import Image from 'next/image'
import Link from 'next/link'

const caseStudies = [
  {
    number: '27%',
    title: 'traffic increase one week post-launch',
    logo: 'attentive.svg',
    color: '#FFF182',
    gradient: 'bg-gradient-to-b from-[#FFF182]',
    img: 'testimonial_1.png'
    
  },
  {
    number: '3x',
    title: 'faster time to launch',
    logo: 'ncr.svg',
    color: '#60CC47',
    gradient: 'bg-gradient-to-b from-[#60CC47]',
    img: 'testimonial_2.png'
  },
  {
    number: '50+',
    title: 'person design team',
    logo: 'dell.svg',
    color:'#2A2F6F',
    gradient: 'bg-gradient-to-b from-[#2A2F6F]',
    img: 'testimonial_3.png'
  },
  {
    number: '20x',
    title: 'faster page updates',
    logo: 'shift.svg',
    color:'#00B37F',
    gradient: 'bg-gradient-to-b from-[#00B37F]',
    img: 'testimonial_4.png'
  }
]

export default function Testimonials() {
  return <section className='max-w-7xl mx-auto'>
    <div className="flex justify-between">
      <h2 className='text-7xl max-w-3xl font-medium'>
        Trusted by 200,000+ leading organizations
      </h2>
      <div className='flex gap-4 self-end'>
        <Image  src="/images/long-arrow-right.svg" width={29} height={16} alt='arrow right' />
        <Image  src="/images/long-arrow-left.svg" width={29} height={16} alt='arrow left' />
      </div>

    </div>
      <div className="py-20">
        <div className="grid grid-cols-4 gap-6"> 
          {caseStudies.map(study =>
          {
            const darkColor = study.logo === 'dell.svg'
            return <div key={study.title} className='relative'>
              <div className={`absolute top-0 left-0 w-full ${study.gradient} h-1/2`}>
                <div className={`flex gap-4 items-center w-full p-4 ${darkColor ? 'text-white': 'text-black'}`}>
                  <span className={`text-4xl font-medium`}>{study.number}</span>
                  <p className='uppercase font-mono text-sm'>{study.title }</p>
                </div>
              </div>
                      <Image src={`/images/${study.img}`} alt={study.title} width={1041} height={1158} className='h-[450px]' />
                      <div style={{backgroundColor: study.color}} className={`absolute bottom-0 w-full p-2.5 px-5 flex items-center justify-between`}>
                        <Image src={`/images/${study.logo}`} alt={study.logo} height={20} width={100} className='object-contain aspect-video' />
                        <Link href={'/case-study'} className={`inline-flex gap-2 ${darkColor ? 'text-white': 'text-black'}`}>
                          Read More
                          <Image src="/images/long-arrow-left.svg" width={29} height={16} className={`${darkColor ? 'invert': ''} `} alt='Arrow right'  />
                        </Link>
                      </div>
                  </div>
          }
          )}
        </div>
      </div>
  </section>
}