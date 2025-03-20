import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Background Section */}
      <div className="bg-primary-50-dotted-plattern bg-contain"></div>

      {/* Main Content Section */}
      <div className="wrapper grid grid-cols-1 gap-5 md:grid-cols-2 2xl:gap-0">
        <div className="flex flex-col justify-center gap-8">
          <h1 className="h1-bold">Host, connect, celebrate: your events, our platform!</h1>
          <p className="p-regular-20 md:p-regular-24">
            Book and learn helpful tips from 3,168+ mentors in world-class companies with our global community.
          </p>

          {/* Button for Explore Now */}
          <Link href="#events" className="w-full sm:w-fit py-3 px-6 text-lg bg-blue-500 hover:bg-blue-600 text-white rounded-full text-center">
            Explore Now
          </Link>
        </div>

        {/* Hero Image */}
        <Image
          src="/assets/images/hero.png"
          alt="Hero Image"
          width={1000} // Width of the image
          height={1000} // Height of the image
          quality={75} // Optional: Adjusts the image quality (from 1 to 100)
          className="max-h-[70vh] object-contain object-center 2xl:max-h-[50vh]"
        />
      </div>

      {/* Events Section */}
      <section id="events" className="wrapper my-8 flex flex-col gap-8 md:gap-12">
        <h2 className="h2-bold text-center">Trust by <br/> Thousands of Events</h2> 
        <div className="flex w-full flex-col gap-5 md:flex-row">
          Search
          CategoryFilter 
        </div>
      </section>
    </div>
  );
}
