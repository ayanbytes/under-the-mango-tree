import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1F3A2C] text-[#FAF6EF] py-16 border-t border-[#FAF6EF]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          <div className="md:col-span-2">
            <h2 className="font-serif text-3xl text-[#C0975A] tracking-wide mb-6">
              Under The Mango Tree
            </h2>
            <p className="text-[#FAF6EF]/70 font-sans max-w-sm mb-6 leading-relaxed">
              Part of Jehan Numa Palace, Bhopal — a heritage hotel blending British colonial, Italian Renaissance and Classical Greek architecture.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg text-[#C0975A] mb-4">Quick Links</h3>
            <ul className="space-y-3 font-sans text-[#FAF6EF]/70">
              <li><Link href="#story" className="hover:text-[#C0975A] transition-colors">The Concept</Link></li>
              <li><Link href="#menu" className="hover:text-[#C0975A] transition-colors">Menu Highlights</Link></li>
              <li><Link href="#ambience" className="hover:text-[#C0975A] transition-colors">Ambience</Link></li>
              <li><Link href="#reviews" className="hover:text-[#C0975A] transition-colors">Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-[#C0975A] mb-4">Contact</h3>
            <address className="not-italic space-y-3 font-sans text-[#FAF6EF]/70">
              <p>Jehan Numa Palace Hotel,<br />Shyamla Hills, Bhopal</p>
              <p><a href="tel:07415158292" className="hover:text-[#C0975A] transition-colors">074151 58292</a></p>
              <p className="mt-4"><a href="#reservation" className="text-[#C0975A] hover:text-[#C0975A]/80 border-b border-[#C0975A]/40 pb-0.5 transition-colors">Reserve a Table</a></p>
            </address>
          </div>

        </div>

        <div className="pt-8 border-t border-[#FAF6EF]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#FAF6EF]/40 font-sans">
          <p>&copy; {new Date().getFullYear()} Under The Mango Tree. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-[#FAF6EF]/80 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#FAF6EF]/80 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
