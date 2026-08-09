import { Component, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: string;
  title: string;
  categories: string[];
  badge: string;
  image: string;
  colors: { hex: string; name: string }[];
  desc: string;
}

interface GalleryItem {
  id: number;
  category: string;
  title: string;
  caption: string;
  image: string;
  placeholder: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // --- Brand Configuration ---
  readonly companyName = 'Friends Garments';
  readonly gstin = '33DNHPM8156E1ZW';
  readonly contactPhone = '+91 96007 97849';
  readonly contactEmail = 'friendsgarments.cbe@gmail.com';
  readonly factoryAddress = 'No.343, 3rd Floor, Prozone Mall Entrance (Opp), Sathy Main Road, LGB Bus Stop, Coimbatore - 641 035';
  readonly administrativePhone = '919600797849';

  // --- Dynamic Application State Signals ---
  isMobileMenuOpen = signal(false);
  activeSection = signal('home');

  // --- Scroll Spy host event listener ---
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const offset = 140; // account for sticky header height
    const sections = ['home', 'about', 'products', 'industries', 'process', 'gallery', 'faq', 'contact'];

    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        const top = element.offsetTop - offset;
        const bottom = top + element.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          this.activeSection.set(sectionId);
          break;
        }
      }
    }
  }

  // Product Search and Filter
  searchTerm = signal('');
  activeFilter = signal('all');

  // Modals Visibility
  isSizeModalOpen = signal(false);
  isQuoteModalOpen = signal(false);
  isSuccessModalOpen = signal(false);

  // Modal Sub-state
  activeSizeTab = signal('shirts');

  // Gallery Lightbox
  activeGalleryFilter = signal('all');
  activeLightboxIndex = signal<number | null>(null);

  // Testimonial slide index
  activeTestimonialIndex = signal(0);

  // FAQ accordion active index
  activeFaqIndex = signal<number | null>(null);

  // Quote Form Data binding
  quoteForm = {
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    uniformType: '',
    quantity: null as number | null,
    message: '',
    fileName: ''
  };

  // --- Product Catalog Database ---
  readonly products = signal<Product[]>([
    {
      id: 'sch-01',
      title: 'Premium School Blazer',
      categories: ['school'],
      badge: 'Top Rated',
      image: 'images/school_uniform.png',
      colors: [
        { hex: '#0B192C', name: 'Navy Blue' },
        { hex: '#581845', name: 'Maroon' },
        { hex: '#1C3144', name: 'Dark Slate' }
      ],
      desc: 'Tailored school blazer with high-durability lining and chest logo crest embroidery option. Wash-and-wear synthetic blend.'
    },
    {
      id: 'sch-02',
      title: 'Classic School Polo Shirt Set',
      categories: ['school'],
      badge: 'Daily Comfort',
      image: 'images/school_uniform.png',
      colors: [
        { hex: '#FFFFFF', name: 'White' },
        { hex: '#A5C4D4', name: 'Sky Blue' },
        { hex: '#FFC300', name: 'Yellow' }
      ],
      desc: 'Breathable combed cotton polo shirt matching with durable pleat skirts or double-stitch cotton trousers.'
    },
    {
      id: 'corp-01',
      title: 'Executive Business Suit',
      categories: ['corporate'],
      badge: 'Premium Fit',
      image: 'images/corporate_uniform.png',
      colors: [
        { hex: '#1C1C1C', name: 'Charcoal Black' },
        { hex: '#2B3E50', name: 'Midnight Blue' },
        { hex: '#7F8C8D', name: 'Steel Gray' }
      ],
      desc: 'Wrinkle-resistant poly-wool corporate suit set. Precision shoulder padding and custom inner branding embroidery.'
    },
    {
      id: 'corp-02',
      title: 'Oxford Cotton Corporate Shirt',
      categories: ['corporate'],
      badge: 'Anti-Wrinkle',
      image: 'images/corporate_uniform.png',
      colors: [
        { hex: '#FFFFFF', name: 'Pure White' },
        { hex: '#D6EAF8', name: 'Light Blue' },
        { hex: '#FADBD8', name: 'Soft Pink' }
      ],
      desc: '100% combed Oxford cotton formal office shirts. Anti-pilling collar points and customized cuff stitching patterns.'
    },
    {
      id: 'ind-01',
      title: 'Heavy-Duty Industrial Boiler Suit',
      categories: ['industrial'],
      badge: 'Tough Wear',
      image: 'images/industrial_uniform.png',
      colors: [
        { hex: '#1F4E79', name: 'Factory Blue' },
        { hex: '#D35400', name: 'Safety Orange' },
        { hex: '#27AE60', name: 'Mechanical Green' }
      ],
      desc: 'Heavy-duty cotton canvas boiler coverall. Reinforced triple seams, utility tool pockets, and heavy YKK zippers.'
    },
    {
      id: 'ind-02',
      title: 'High-Visibility Safety Jacket',
      categories: ['industrial'],
      badge: 'ISO Certified',
      image: 'images/industrial_uniform.png',
      colors: [
        { hex: '#ADF802', name: 'Neon Green' },
        { hex: '#FF5733', name: 'Neon Orange' }
      ],
      desc: 'Fluorescent polyester safety vest with EN471 certified glass-beaded retro-reflective tape bands.'
    },
    {
      id: 'med-01',
      title: 'Professional Anti-Microbial Lab Coat',
      categories: ['medical'],
      badge: 'Clinical Grade',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#FFFFFF', name: 'Lab White' },
        { hex: '#EAEDED', name: 'Sterile Gray' }
      ],
      desc: 'Sanitized fluid-resistant medical coats. Features side pocket entries, notch collar, and pen sleeve division.'
    },
    {
      id: 'med-02',
      title: 'Lightweight Comfort Scrub Suit',
      categories: ['medical'],
      badge: 'Bestseller',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#34495E', name: 'Navy Scrubs' },
        { hex: '#1ABC9C', name: 'Teal Green' },
        { hex: '#8E44AD', name: 'Royal Purple' }
      ],
      desc: 'Ultra-lightweight, moisture-wicking scrubs set. V-neck top with deep pockets and comfortable elastic drawstring pants.'
    },
    {
      id: 'hosp-01',
      title: 'Master Chef Coat & Apron Set',
      categories: ['hospitality'],
      badge: 'Heat Resistant',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#FFFFFF', name: 'White & Black' },
        { hex: '#1C1C1C', name: 'Full Black' }
      ],
      desc: 'Double-breasted executive chef jackets in heavy cotton twill. Features cloth-knot buttons and moisture ventilation grids.'
    },
    {
      id: 'hosp-02',
      title: 'Front-Desk Hospitality Blazer',
      categories: ['hospitality'],
      badge: 'Elegant Style',
      image: 'images/corporate_uniform.png',
      colors: [
        { hex: '#2C3E50', name: 'Navy Crest' },
        { hex: '#3E2723', name: 'Luxury Maroon' }
      ],
      desc: 'Premium hotel reception blazers. Snug fit, gold-button options, and custom lapel piping trim.'
    },
    {
      id: 'serv-01',
      title: 'Security Officer Uniform Set',
      categories: ['services'],
      badge: 'Tactical',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#2E4053', name: 'Security Blue' },
        { hex: '#EAECEE', name: 'Khaki Stone' }
      ],
      desc: 'Formal security uniform set with shoulder epaulets, double pocket flaps, badge loops, and matching belt loops.'
    },
    {
      id: 'serv-02',
      title: 'Housekeeping Comfort Tunic',
      categories: ['services'],
      badge: 'Easy Flex',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#5D6D7E', name: 'Slate Blue' },
        { hex: '#7E5109', name: 'Earth Brown' },
        { hex: '#0B5345', name: 'Teal Forest' }
      ],
      desc: 'Housekeeping staff tunic set. Stain-release fabric treatment, flexible action back-pleat, and side pockets.'
    },
    {
      id: 'spt-01',
      title: 'Dry-Fit Sports Jersey',
      categories: ['sports'],
      badge: 'Sublimation',
      image: 'images/school_uniform.png',
      colors: [
        { hex: '#E74C3C', name: 'Fire Red' },
        { hex: '#2980B9', name: 'Ocean Blue' },
        { hex: '#F1C40F', name: 'Gold Yellow' }
      ],
      desc: '100% polyester mesh dry-fit sports jerseys. Complete digital sublimation print options for custom numbers/names.'
    },
    {
      id: 'spt-02',
      title: 'Premium Corporate Polo T-Shirt',
      categories: ['sports'],
      badge: 'Branded',
      image: 'images/friends_hero.png',
      colors: [
        { hex: '#1B2631', name: 'Navy' },
        { hex: '#78281F', name: 'Burgundy' },
        { hex: '#1E8449', name: 'Forest Green' },
        { hex: '#D35400', name: 'Safety Orange' }
      ],
      desc: 'Heavy-weight 240 GSM honeycomb cotton polo t-shirts. Elegant rib collar, double-button placket, and custom cuffs.'
    }
  ]);

  // Track active swatch colors dynamically for cards
  activeSwatches = signal<{ [productId: string]: { hex: string; name: string } }>({
    'sch-01': { hex: '#0B192C', name: 'Navy Blue' },
    'sch-02': { hex: '#FFFFFF', name: 'White' },
    'corp-01': { hex: '#1C1C1C', name: 'Charcoal Black' },
    'corp-02': { hex: '#FFFFFF', name: 'Pure White' },
    'ind-01': { hex: '#1F4E79', name: 'Factory Blue' },
    'ind-02': { hex: '#ADF802', name: 'Neon Green' },
    'med-01': { hex: '#FFFFFF', name: 'Lab White' },
    'med-02': { hex: '#34495E', name: 'Navy Scrubs' },
    'hosp-01': { hex: '#FFFFFF', name: 'White & Black' },
    'hosp-02': { hex: '#2C3E50', name: 'Navy Crest' },
    'serv-01': { hex: '#2E4053', name: 'Security Blue' },
    'serv-02': { hex: '#5D6D7E', name: 'Slate Blue' },
    'spt-01': { hex: '#E74C3C', name: 'Fire Red' },
    'spt-02': { hex: '#1B2631', name: 'Navy' }
  });

  // --- Gallery Items Database ---
  readonly galleryItems = signal<GalleryItem[]>([
    { id: 1, category: 'facility', title: 'Manufacturing Unit', caption: 'Our state-of-the-art manufacturing, stitching, and finishing lines.', image: 'images/friends_hero.png', placeholder: 'Modern Stitching Factory' },
    { id: 2, category: 'facility', title: 'Stitching & Embroidery', caption: 'Computerized high-definition embroidery for institutional logos.', image: 'images/friends_hero.png', placeholder: 'Logo Embroidery Machinery' },
    { id: 3, category: 'school-u', title: 'School Uniforms', caption: 'Complete summer and winter sets for K-12 campuses.', image: 'images/school_uniform.png', placeholder: 'Students Wearing Uniforms' },
    { id: 4, category: 'corporate-u', title: 'Corporate Uniforms', caption: 'Tailored business suits for executive teams and brand identity.', image: 'images/corporate_uniform.png', placeholder: 'Executive Office Apparel' },
    { id: 5, category: 'industrial-u', title: 'Industrial Uniforms', caption: 'Heavy duty boiler suits and high-visibility safety workwear.', image: 'images/industrial_uniform.png', placeholder: 'Factory Workers Wearing Overalls' },
    { id: 6, category: 'industrial-u', title: 'Hospital Uniforms', caption: 'Anti-microbial scrub suits, doctor coats, and patient apparel.', image: 'images/industrial_uniform.png', placeholder: 'Doctors in Medical Scrubs' },
    { id: 7, category: 'corporate-u', title: 'Hotel Uniforms', caption: 'Formal front office, housekeeping, and F&B staff uniforms.', image: 'images/corporate_uniform.png', placeholder: 'Hospitality Front Desk Staff' },
    { id: 8, category: 'sports-u', title: 'Sports Uniforms', caption: 'Sublimated jerseys with custom names, numbers, and sponsors.', image: 'images/school_uniform.png', placeholder: 'Sports Team Football Jerseys' }
  ]);

  // --- Computed Filtered Signals ---
  filteredProducts = computed(() => {
    const filter = this.activeFilter();
    const query = this.searchTerm().toLowerCase().trim();

    return this.products().filter(prod => {
      const matchesCategory = filter === 'all' || prod.categories.includes(filter);
      const matchesSearch = prod.title.toLowerCase().includes(query) ||
        prod.desc.toLowerCase().includes(query) ||
        prod.categories.some(cat => cat.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  });

  filteredGalleryItems = computed(() => {
    const filter = this.activeGalleryFilter();
    return this.galleryItems().filter(item => {
      if (filter === 'all') return true;
      return item.category === filter;
    });
  });

  // --- Testimonial Slide Operations ---
  readonly testimonials = [
    {
      quote: "Friends Garments delivered 1,200 sets of school uniforms for our campuses. The stitching is impeccable, the fabric holds up perfectly against daily washing, and the size fitting matches school standards. Excellent coordination throughout.",
      author: "Dr. Ramesh Krishnan",
      role: "Trustee, National Public School Group"
    },
    {
      quote: "We contracted Friends Garments for corporate blazers and shirts for our executive teams. The computerized logo embroidery looks incredibly sharp. They even sent fabric samples beforehand. True bulk clothing professionals.",
      author: "Meera Deshmukh",
      role: "Head of HR, Apex Tech Corporates"
    },
    {
      quote: "For our refinery workers, safety is paramount. Friends Garments designed heavy duty flame-retardant safety jackets with high-visibility reflective taping. The seams are reinforced and the fit allows comfortable movement.",
      author: "Sanjay Shah",
      role: "Operations Manager, Zenith Industrial Ltd"
    }
  ];

  nextTestimonial() {
    this.activeTestimonialIndex.update(idx => (idx + 1) % this.testimonials.length);
  }

  prevTestimonial() {
    this.activeTestimonialIndex.update(idx => (idx - 1 + this.testimonials.length) % this.testimonials.length);
  }

  // --- Lightbox Operations ---
  openLightbox(index: number) {
    this.activeLightboxIndex.set(index);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.activeLightboxIndex.set(null);
    this.restoreScroll();
  }

  nextLightbox() {
    const length = this.filteredGalleryItems().length;
    this.activeLightboxIndex.update(idx => idx !== null ? (idx + 1) % length : null);
  }

  prevLightbox() {
    const length = this.filteredGalleryItems().length;
    this.activeLightboxIndex.update(idx => idx !== null ? (idx - 1 + length) % length : null);
  }

  // --- Swatch Trigger ---
  selectSwatch(productId: string, color: { hex: string; name: string }) {
    this.activeSwatches.update(swatches => {
      return {
        ...swatches,
        [productId]: color
      };
    });
  }

  // --- Modal Helpers ---
  openSizeModal(preselectTab = 'shirts') {
    this.activeSizeTab.set(preselectTab);
    this.isSizeModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  openQuoteModal() {
    this.isQuoteModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal(modalName: 'size' | 'quote' | 'success') {
    if (modalName === 'size') this.isSizeModalOpen.set(false);
    if (modalName === 'quote') this.isQuoteModalOpen.set(false);
    if (modalName === 'success') this.isSuccessModalOpen.set(false);

    // Restore scroll if all closed
    if (!this.isSizeModalOpen() && !this.isQuoteModalOpen() && !this.isSuccessModalOpen() && this.activeLightboxIndex() === null) {
      this.restoreScroll();
    }
  }

  private restoreScroll() {
    document.body.style.overflow = '';
  }

  // --- Product Card Actions ---
  enquireProduct(prod: Product) {
    let optVal = 'other';
    const lowerTitle = prod.title.toLowerCase();

    if (lowerTitle.includes('school')) optVal = 'school';
    else if (lowerTitle.includes('college')) optVal = 'college';
    else if (lowerTitle.includes('corporate') || lowerTitle.includes('business') || lowerTitle.includes('oxford')) optVal = 'corporate';
    else if (lowerTitle.includes('boiler') || lowerTitle.includes('safety') || lowerTitle.includes('jacket') || lowerTitle.includes('industrial')) optVal = 'industrial';
    else if (lowerTitle.includes('lab') || lowerTitle.includes('scrub')) optVal = 'hospital';
    else if (lowerTitle.includes('chef') || lowerTitle.includes('hotel') || lowerTitle.includes('receptionist')) optVal = 'hotel';
    else if (lowerTitle.includes('security')) optVal = 'security';
    else if (lowerTitle.includes('housekeeping') || lowerTitle.includes('tunic')) optVal = 'housekeeping';
    else if (lowerTitle.includes('jersey') || lowerTitle.includes('sports') || lowerTitle.includes('polo')) optVal = 'sports';

    this.quoteForm.uniformType = optVal;
    this.quoteForm.message = `Interested in placing a bulk order inquiry for: ${prod.title}. Selected Color: ${this.activeSwatches()[prod.id]?.name || 'Default'}. Please send fabric swatches and size estimations.`;

    this.openQuoteModal();
  }

  // Sizing mapping on card buttons
  getSizeTabType(prod: Product): string {
    const lowerTitle = prod.title.toLowerCase();
    if (lowerTitle.includes('blazer') || lowerTitle.includes('coat') || lowerTitle.includes('tunic') || lowerTitle.includes('boiler') || lowerTitle.includes('jacket')) {
      return 'blazers';
    } else if (lowerTitle.includes('trouser') || lowerTitle.includes('skirt') || lowerTitle.includes('pant')) {
      return 'trousers';
    }
    return 'shirts';
  }

  // --- FAQ Toggles ---
  toggleFaq(index: number) {
    this.activeFaqIndex.update(curr => curr === index ? null : index);
  }

  // --- File Upload text trigger ---
  onLogoFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.quoteForm.fileName = file.name;
    } else {
      this.quoteForm.fileName = '';
    }
  }

  // --- Uniform Label Translation Map ---
  getUniformTypeLabel(val: string): string {
    const mappings: { [key: string]: string } = {
      'school': 'School Uniforms (பள்ளி சீருடைகள்)',
      'college': 'College Uniforms (கல்லூரி சீருடைகள்)',
      'corporate': 'Corporate Office Uniforms (நிறுவன சீருடைகள்)',
      'industrial': 'Industrial Workwear (தொழிற்சாலை உடைகள்)',
      'hospital': 'Hospital Scrubs & Lab Coats (மருத்துவமனை சீருடைகள்)',
      'hotel': 'Hotel & Chef Coats (ஹோட்டல் சீருடைகள்)',
      'security': 'Security Agency Wear (பாதுகாப்பு சீருடைகள்)',
      'housekeeping': 'Housekeeping Uniforms (துப்புரவு சீருடைகள்)',
      'sports': 'Sports Jerseys (விளையாட்டு சீருடைகள்)',
      'other': 'Other Customized Apparel (இதர சீருடைகள்)'
    };
    return mappings[val] || val || 'Custom';
  }

  // --- Form Submission Handling ---
  onSubmitQuote(event: Event) {
    event.preventDefault();

    const f = this.quoteForm;
    const typeLabel = this.getUniformTypeLabel(f.uniformType);

    // Attractive combined Tamil and English WhatsApp message template
    const whatsappMsg = `வணக்கம் Friends Garments! I would like to request a bulk uniform quote:
    ---------------------------------------------
    📋 Bulk Quote Inquiry / மொத்த விலை விபரம்

    🏢 Company / நிறுவனம்: ${f.companyName || 'N/A'}
    👤 Contact Person / தொடர்பு நபர்: ${f.contactPerson || 'N/A'}
    📞 Phone / தொலைபேசி: ${f.phone || 'N/A'}
    ✉️ Email / மின்னஞ்சல்: ${f.email || 'N/A'}
    👔 Uniform Style / சீருடை வகை: ${typeLabel}
    🔢 Quantity / எண்ணிக்கை: ${f.quantity || 'N/A'}
    📝 Specifications / குறிப்புகள்: ${f.message || 'None'}
    ---------------------------------------------
    தயவுசெய்து எங்கள் நிறுவனத்திற்கான தையல் கட்டண விவரங்களை அனுப்பவும்.
    Please send us fabric details and pricing estimates. Thank you!`;

    const encodedText = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/${this.administrativePhone}?text=${encodedText}`;

    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, '_blank');

    // Close Modal
    this.isQuoteModalOpen.set(false);

    // Clear Form inputs
    this.quoteForm = {
      companyName: '',
      contactPerson: '',
      phone: '',
      email: '',
      uniformType: '',
      quantity: null,
      message: '',
      fileName: ''
    };

    // Show Success Modal
    this.isSuccessModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  // --- Catalogue PDF Mock Download ---
  downloadCatalogue(event: Event) {
    event.preventDefault();
    const content = `
${this.companyName.toUpperCase()} - PRODUCT CATALOGUE
=========================================
GSTIN: ${this.gstin}
Certified Bulk Uniform Manufacturing & Custom Stitching
Address: ${this.factoryAddress}
Enquiries: ${this.contactEmail} | ${this.contactPhone}

UNIFORM CATEGORIES & FABRIC OPTIONS:
-----------------------------------------
1. School Uniforms: Oxford Cotton, Polyester-Cotton blend (65/35), Poly-Viscose.
2. Corporate Suits & Blazers: Wool-blend, anti-wrinkle gabardine.
3. Industrial Safety: 100% Flame-retardant Cotton, high-viz retroreflective tapes.
4. Hospital Scrubs & Lab Coats: Spill-resistant, anti-microbial sanitized blends.
5. Hospitality Uniforms: Breathable Chef drill twill, bellboy coats with PMS color matching.
6. Sports Kits & Polo Tees: Honeycomb pique cotton (240 GSM), Sublimated dry-fit mesh.

SIZES INCLUDED: XS (36), S (38), M (40), L (42), XL (44), XXL (46).
Custom measurement stitching available for bulk orders.

For detailed pricing matching your requirements,
please contact us:
📍 ${this.factoryAddress}
📧 ${this.contactEmail}
📞 ${this.contactPhone}
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'friends-garments-catalogue.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Nav link click smooth scrolls
  scrollToSection(sectionId: string, event: Event) {
    event.preventDefault();
    this.isMobileMenuOpen.set(false);

    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      this.activeSection.set(sectionId);
    }
  }

  // Quick footer category filters
  footerFilter(cat: string, event: Event) {
    this.scrollToSection('products', event);
    this.activeFilter.set(cat);
  }
}
