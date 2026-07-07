"use client"

export default function Hero() {
  return (
    <section className="relative bg-white py-20 md:py-32 overflow-hidden border-b border-border">
      <div className="absolute top-32 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
              Welcome to our school
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance leading-tight">
              Nurturing Young Minds
            </h1>
            <p className="text-lg md:text-xl mb-8 text-muted-foreground text-pretty leading-relaxed">
              Providing a safe, warm, and engaging environment where children learn through play, creativity, and care.
              Join our community today.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="/contact"
                className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3 rounded-full font-semibold smooth-transition transform hover:scale-105 inline-block shadow-lg hover:shadow-xl"
              >
                Enroll Now
              </a>
              <a
                href="#programs"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-full font-semibold smooth-transition transform hover:scale-105 inline-block"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="hidden md:block scale-in">
            <div className="relative rounded-[3rem] overflow-hidden shadow-organic rotate-2 hover:rotate-0 smooth-transition duration-500">
              <img
                src="/images/uploaded_image_4_1765292929184.jpg"
                alt="Teacher engaging with children in classroom"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
