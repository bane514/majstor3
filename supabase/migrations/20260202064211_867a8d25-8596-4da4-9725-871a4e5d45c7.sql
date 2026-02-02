-- Enable PostGIS extension for location-based queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create categories enum for handyman services
CREATE TYPE service_category AS ENUM (
  'vodoinstalater',
  'elektricar',
  'stolar',
  'bravar',
  'moler',
  'keramicar',
  'parketar',
  'klimatizacija',
  'krovopokrivac',
  'selidbe',
  'cistenje',
  'bastar',
  'ostalo'
);

-- Create profiles table for handymen (majstori)
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  bio TEXT,
  phone TEXT,
  category service_category NOT NULL DEFAULT 'ostalo',
  location geography(POINT, 4326),
  address TEXT,
  city TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  view_count INTEGER NOT NULL DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 0.0,
  source_url TEXT,
  external_id TEXT,
  last_scraped_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create services table for individual services offered
CREATE TABLE public.services (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  service_name TEXT NOT NULL,
  price_estimate TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create claims table for profile claiming
CREATE TABLE public.claims (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(profile_id, user_id)
);

-- Create analytics table for tracking views and clicks
CREATE TABLE public.profile_analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('view', 'phone_click')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_analytics ENABLE ROW LEVEL SECURITY;

-- Profiles: Public read, owners can update their verified profiles
CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Verified users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id AND is_verified = true);

-- Services: Public read, profile owners can manage
CREATE POLICY "Services are viewable by everyone"
  ON public.services FOR SELECT
  USING (true);

CREATE POLICY "Profile owners can insert services"
  ON public.services FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = profile_id AND user_id = auth.uid() AND is_verified = true
    )
  );

CREATE POLICY "Profile owners can update services"
  ON public.services FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = profile_id AND user_id = auth.uid() AND is_verified = true
    )
  );

CREATE POLICY "Profile owners can delete services"
  ON public.services FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = profile_id AND user_id = auth.uid() AND is_verified = true
    )
  );

-- Claims: Users can view/create their own claims
CREATE POLICY "Users can view their own claims"
  ON public.claims FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create claims"
  ON public.claims FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Analytics: Anyone can insert, profile owners can view their analytics
CREATE POLICY "Anyone can insert analytics"
  ON public.profile_analytics FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Profile owners can view their analytics"
  ON public.profile_analytics FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = profile_id AND user_id = auth.uid()
    )
  );

-- Create the get_nearby_majstori function using PostGIS
CREATE OR REPLACE FUNCTION public.get_nearby_majstori(
  lat DOUBLE PRECISION,
  long DOUBLE PRECISION,
  radius_meters INTEGER DEFAULT 50000,
  category_filter service_category DEFAULT NULL,
  result_limit INTEGER DEFAULT 50
)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  slug TEXT,
  bio TEXT,
  phone TEXT,
  category service_category,
  address TEXT,
  city TEXT,
  is_verified BOOLEAN,
  view_count INTEGER,
  rating DECIMAL,
  distance_meters DOUBLE PRECISION
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.full_name,
    p.slug,
    p.bio,
    p.phone,
    p.category,
    p.address,
    p.city,
    p.is_verified,
    p.view_count,
    p.rating,
    ST_Distance(
      p.location,
      ST_SetSRID(ST_MakePoint(long, lat), 4326)::geography
    ) AS distance_meters
  FROM public.profiles p
  WHERE 
    p.location IS NOT NULL
    AND ST_DWithin(
      p.location,
      ST_SetSRID(ST_MakePoint(long, lat), 4326)::geography,
      radius_meters
    )
    AND (category_filter IS NULL OR p.category = category_filter)
  ORDER BY distance_meters ASC
  LIMIT result_limit;
END;
$$;

-- Create function to increment view count
CREATE OR REPLACE FUNCTION public.increment_view_count(profile_id_input UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.profiles
  SET view_count = view_count + 1
  WHERE id = profile_id_input;
  
  INSERT INTO public.profile_analytics (profile_id, event_type)
  VALUES (profile_id_input, 'view');
END;
$$;

-- Create function to record phone click
CREATE OR REPLACE FUNCTION public.record_phone_click(profile_id_input UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profile_analytics (profile_id, event_type)
  VALUES (profile_id_input, 'phone_click');
END;
$$;

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_claims_updated_at
  BEFORE UPDATE ON public.claims
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for performance
CREATE INDEX idx_profiles_location ON public.profiles USING GIST (location);
CREATE INDEX idx_profiles_category ON public.profiles (category);
CREATE INDEX idx_profiles_city ON public.profiles (city);
CREATE INDEX idx_profiles_slug ON public.profiles (slug);
CREATE INDEX idx_services_profile_id ON public.services (profile_id);
CREATE INDEX idx_analytics_profile_id ON public.profile_analytics (profile_id);
CREATE INDEX idx_analytics_created_at ON public.profile_analytics (created_at);