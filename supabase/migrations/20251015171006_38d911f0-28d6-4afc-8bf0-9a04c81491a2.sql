-- Create role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Add user_id columns to existing tables
ALTER TABLE public.resume_versions ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.portfolio_content ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.profile_images ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add is_public flag for sharing control
ALTER TABLE public.resume_versions ADD COLUMN is_public BOOLEAN DEFAULT false;
ALTER TABLE public.portfolio_content ADD COLUMN is_public BOOLEAN DEFAULT false;

-- Drop existing permissive policies
DROP POLICY IF EXISTS "Anyone can view resume versions" ON public.resume_versions;
DROP POLICY IF EXISTS "Service role can insert resume versions" ON public.resume_versions;
DROP POLICY IF EXISTS "Service role can update resume versions" ON public.resume_versions;
DROP POLICY IF EXISTS "Service role can delete resume versions" ON public.resume_versions;

DROP POLICY IF EXISTS "Anyone can view portfolio content" ON public.portfolio_content;
DROP POLICY IF EXISTS "Service role can insert portfolio content" ON public.portfolio_content;
DROP POLICY IF EXISTS "Service role can update portfolio content" ON public.portfolio_content;
DROP POLICY IF EXISTS "Service role can delete portfolio content" ON public.portfolio_content;

DROP POLICY IF EXISTS "Anyone can view profile images" ON public.profile_images;
DROP POLICY IF EXISTS "Service role can insert profile images" ON public.profile_images;
DROP POLICY IF EXISTS "Service role can update profile images" ON public.profile_images;
DROP POLICY IF EXISTS "Service role can delete profile images" ON public.profile_images;

-- Create secure RLS policies for resume_versions
CREATE POLICY "Users can view own resumes" ON public.resume_versions
FOR SELECT USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "Users can insert own resumes" ON public.resume_versions
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own resumes" ON public.resume_versions
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own resumes" ON public.resume_versions
FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all resumes" ON public.resume_versions
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Create secure RLS policies for portfolio_content
CREATE POLICY "Anyone can view public portfolio" ON public.portfolio_content
FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can insert own content" ON public.portfolio_content
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own content" ON public.portfolio_content
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own content" ON public.portfolio_content
FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all content" ON public.portfolio_content
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Create secure RLS policies for profile_images
CREATE POLICY "Users can view own images" ON public.profile_images
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own images" ON public.profile_images
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own images" ON public.profile_images
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own images" ON public.profile_images
FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all images" ON public.profile_images
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Make storage buckets private
UPDATE storage.buckets SET public = false WHERE id IN ('resumes', 'profile-images');

-- Drop existing storage policies
DROP POLICY IF EXISTS "Anyone can view resumes" ON storage.objects;
DROP POLICY IF EXISTS "Service role can insert resumes" ON storage.objects;
DROP POLICY IF EXISTS "Service role can update resumes" ON storage.objects;
DROP POLICY IF EXISTS "Service role can delete resumes" ON storage.objects;

DROP POLICY IF EXISTS "Anyone can view profile images" ON storage.objects;
DROP POLICY IF EXISTS "Service role can insert profile images" ON storage.objects;
DROP POLICY IF EXISTS "Service role can update profile images" ON storage.objects;
DROP POLICY IF EXISTS "Service role can delete profile images" ON storage.objects;

-- Create secure storage policies for resumes bucket
CREATE POLICY "Users can view own resumes" ON storage.objects
FOR SELECT USING (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can upload own resumes" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can update own resumes" ON storage.objects
FOR UPDATE USING (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete own resumes" ON storage.objects
FOR DELETE USING (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Create secure storage policies for profile-images bucket
CREATE POLICY "Users can view own profile images" ON storage.objects
FOR SELECT USING (bucket_id = 'profile-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can upload own profile images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'profile-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can update own profile images" ON storage.objects
FOR UPDATE USING (bucket_id = 'profile-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete own profile images" ON storage.objects
FOR DELETE USING (bucket_id = 'profile-images' AND (storage.foldername(name))[1] = auth.uid()::text);