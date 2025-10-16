import Link from "next/link"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
const navLinks = [{
  name: "Product",
  href: '/',
  type: 'dropdown'
},
{
  name: "Solutions",
  href: '/',
  type: 'dropdown'
}, {
  name: "Resources",
  href: '/',
  type: 'dropdown'
  },{
  name: "Enterprise",
  href: '/',
  type: 'plain'
}, {
  name: "Pricing",
  href: '/',
  type: 'plain'
}]

export default function Header() {
  return <header className='h-18 flex items-center justify-between bg-[#0E0E0E] border-b border-b-gray-800'>
    <div className='w-full max-w-7xl mx-auto flex items-center justify-between'>
      <div className="flex gap-4">
        <Image src={'/images/webflow-logo.svg'} width={84} height={22} alt='Webflow logo' />

        {navLinks.map(link => (
          <Link key={link.href} href={link.href} className='flex text-white items-center'>
            {link.name}
            {link.type === 'dropdown' && <ChevronDown className='inline-block ml-1 h-4 w-4' />}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <span className='text-white'>#MadeInWebflow</span>
        <Link href={'/contact'} className='bg-gray-800 text-white px-6 py-4 font-semibold'>Contact Sales</Link>
        <Link href={'/contact'} className='bg-primary text-white px-6 py-4 font-semibold '>View Dashboard</Link>
        </div>
      </div>
  </header>
}
