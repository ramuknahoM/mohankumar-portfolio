-- Create resume versions table
CREATE TABLE public.resume_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version_number INTEGER NOT NULL,
  version_name TEXT NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  pdf_url TEXT,
  is_active BOOLEAN DEFAULT false,
  parsed_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create portfolio content table
CREATE TABLE public.portfolio_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type TEXT NOT NULL,
  content_data JSONB NOT NULL,
  resume_version_id UUID REFERENCES public.resume_versions(id) ON DELETE CASCADE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create profile images table
CREATE TABLE public.profile_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.resume_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_images ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for resume_versions (public read, admin write)
CREATE POLICY "Anyone can view resume versions"
  ON public.resume_versions FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert resume versions"
  ON public.resume_versions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can update resume versions"
  ON public.resume_versions FOR UPDATE
  USING (true);

CREATE POLICY "Service role can delete resume versions"
  ON public.resume_versions FOR DELETE
  USING (true);

-- Create RLS policies for portfolio_content
CREATE POLICY "Anyone can view portfolio content"
  ON public.portfolio_content FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert portfolio content"
  ON public.portfolio_content FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can update portfolio content"
  ON public.portfolio_content FOR UPDATE
  USING (true);

CREATE POLICY "Service role can delete portfolio content"
  ON public.portfolio_content FOR DELETE
  USING (true);

-- Create RLS policies for profile_images
CREATE POLICY "Anyone can view profile images"
  ON public.profile_images FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert profile images"
  ON public.profile_images FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can update profile images"
  ON public.profile_images FOR UPDATE
  USING (true);

CREATE POLICY "Service role can delete profile images"
  ON public.profile_images FOR DELETE
  USING (true);

-- Create storage buckets for resumes and images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('resumes', 'resumes', true);

INSERT INTO storage.buckets (id, name, public) 
VALUES ('profile-images', 'profile-images', true);

-- Storage policies for resumes bucket
CREATE POLICY "Anyone can view resumes"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'resumes');

CREATE POLICY "Service role can upload resumes"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'resumes');

CREATE POLICY "Service role can update resumes"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'resumes');

CREATE POLICY "Service role can delete resumes"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'resumes');

-- Storage policies for profile-images bucket
CREATE POLICY "Anyone can view profile images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'profile-images');

CREATE POLICY "Service role can upload profile images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'profile-images');

CREATE POLICY "Service role can update profile images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'profile-images');

CREATE POLICY "Service role can delete profile images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'profile-images');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for portfolio_content
CREATE TRIGGER update_portfolio_content_updated_at
  BEFORE UPDATE ON public.portfolio_content
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();