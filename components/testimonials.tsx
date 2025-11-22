import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStartup Inc",
    content:
      "TechVision transformed our online presence. Their strategic approach increased our conversions by 250% in just 6 months.",
    avatar: "/diverse-group-avatars.png",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, EcomHub",
    content:
      "The web app they built is a game-changer. Fast, scalable, and exactly what we needed to scale our business.",
    avatar: "/pandora-ocean-scene.png",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, GlobalCorp",
    content:
      "Outstanding digital marketing campaigns. Their data-driven approach delivered measurable results across all channels.",
    avatar: "/diverse-group-futuristic-setting.png",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real success stories from businesses we've helped transform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
