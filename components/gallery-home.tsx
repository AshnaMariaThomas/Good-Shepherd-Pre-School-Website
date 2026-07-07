"use client"

export default function GallerySection() {
    const images = [
        "/images/uploaded_image_0_1765292929184.jpg",
        "/images/uploaded_image_1_1765292929184.jpg",
        "/images/uploaded_image_2_1765292929184.jpg",
        "/images/uploaded_image_3_1765292929184.jpg",
    ]

    return (
        <section className="py-20 md:py-32 bg-secondary/10 border-y border-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Happy Moments</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Capturing the joy, learning, and growth in our classrooms every day.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="group relative h-64 rounded-3xl overflow-hidden shadow-organic hover:shadow-float smooth-transition transform hover:scale-105 rotate-1 hover:rotate-0"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover smooth-transition group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
