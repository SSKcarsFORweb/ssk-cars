import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import RedirectToCar from "./RedirectToCar";

const SITE = "https://www.sskcars.com";
export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function getCar(id: string) {
  const { data } = await supabase
    .from("cars")
    .select("id, brand, model, year, price, km_driven, fuel_type, images")
    .eq("id", id)
    .single();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const car = await getCar(id);
  if (!car) return { title: "SSK CARS" };

  const title = `${car.year} ${car.brand} ${car.model} - SSK CARS`;
  const description = `₹${Number(car.price).toLocaleString("en-IN")} • ${Number(car.km_driven).toLocaleString("en-IN")} km • ${car.fuel_type} | SSK CARS, Gomti Nagar, Lucknow`;
  const image = car.images?.[0];
  const url = `${SITE}/car/${id}`;

  return {
    metadataBase: new URL(SITE),
    title,
    description,
    openGraph: { title, description, url, siteName: "SSK CARS", type: "website", images: image ? [{ url: image }] : [] },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : [] },
  };
}

export default async function CarSharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RedirectToCar id={id} />;
}