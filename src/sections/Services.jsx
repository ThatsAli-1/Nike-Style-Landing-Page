import ServiceCard from "../components/serviceCard"
import { services } from "../constants"
const Services = () => {
  return (
    <section className="max-container flex gap-8
    flex-wrap">
      {
        services.map(service => (
          <ServiceCard key={service.label} {...service}/>
        ))
      }
    </section>
  )
}

export default Services