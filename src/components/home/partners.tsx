
import Image from "next/image"
const partners = [
  {
    name: 'Dell',
    logo: 'Dell-black.svg',
    width: 67,
    height:23
    
  },
  {
    name: 'Orangethoery',
    logo: 'OrangeTheory-black.svg',
    width: 143,
    height:35
  },
  {
    name: 'TED',
    logo: 'Ted-black.svg',
    width: 55,
    height:20
  },
  {
    name: 'VICE',
    logo: 'Vice-black.svg',
      width: 88,
    height:27
  },
  {
    name: 'Dropbox',
    logo: 'Dropbox-black.svg',
    width: 127,
    height:26
  },
  {
    name: 'Greenhouse',
    logo: 'Greenhouse-black.svg',
    width: 127,
    height:26
  },
  {
    name: 'Philips',
    logo: 'Philips-black.svg',
    width: 112,
    height:25
  },
  {
    name: 'Monday',
    logo: 'mondaycom-black.svg',
    width: 150,
    height:30
  },
]

export default function Partners() {
  return <section className='py-10 max-w-[1536px] mx-auto'>
    <div className="flex items-center justify-between gap-20 ">
      {partners.map(partner => <Image key={partner.name} src={`/images/partners/${partner.logo}`} alt={partner.name} height={partner.height} width={partner.width} className='aspect-video object-contain' />)}
    </div>
  </section>
}
