import Link from "next/link"
import Image from "next/image"
const features = [
  {
    title: 'Go live faster',
    description: 'Build, launch, and update sites as quickly as your business moves,without hiring more devs.',
    icon: 'feature_1.svg'
  },
  {
    title: 'Think beyond templates',
    description: 'Design custom sites that give you full control over the user experience — and are always on brand.',
    icon: 'feature_2.svg'
  },
  {
    title: 'Reduce costs',
    description: 'Get the power of code without the cost of developers, managing infrastructure, or additional plug-ins.',
    icon: 'feature_3.svg'
  },
  {
    title: 'Improve your KPIs',
    description: 'Ship more high-impact campaigns, more often — all while optimizing for conversions.',
    icon: 'feature_4.svg'
  },
]

export default function Hero() {
  return <section className='bg-[#0E0E0E] py-30 space-y-8'>
    <h1 className="text-center text-8xl max-w-6xl mx-auto text-white">
      Build with the power of <br /> code — without writing any
    </h1>
    <p className='text-white text-center text-xl max-w-3xl mx-auto'>Take control of HTML, CSS, and JavaScript in a visual canvas. Webflow generates
      clean, semantic code that’s ready to publish or hand to developers.</p>
    <div className="text-center">
    <Link href={'/contact'} className='bg-primary text-white px-6 py-4 font-semibold '>View Dashboard</Link>
    </div>

    <div className="my-30">
      <Image src={'/images/hero-img.png'} width={1380} height={776} alt='Hero image' className='mx-auto shadow-[0_0_200px_0px_#323ED1D9]' />
    </div>

    <div className="grid grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, idx) => (
              <div key={`feature-${idx}` } className='border-t border-white text-white space-y-8 pt-8'>
          <div className="flex gap-2 items-center">
            <Image src={`/images/${feature.icon}`} width={40} height={40} alt={feature.title} className='size-6' />
          <h3 className=' text-2xl'>{feature.title}</h3>
          </div>
          <p className=''>{feature.description}</p>
        </div>
      ))}  
    </div>
  </section>
}
