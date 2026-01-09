import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Users, Award, Globe, Star, Clock, DollarSign, MapPin, HelpCircle, ChevronDown } from 'lucide-react';
import { getFeaturedPrograms, getFeaturedPosts } from '@/lib/api';
import { getInterests } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function HomePage() {
  const featuredPrograms = await getFeaturedPrograms();
  const featuredPosts = await getFeaturedPosts();
  const allInterests = await getInterests();
  const topInterests = allInterests.slice(0, 6);

  return (
    <div>
      {/* Hero Section - SEO Optimized */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-secondary">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920"
            alt="ทัวร์เวียดนาม กรุ๊ปส่วนตัว - Private Tour Vietnam"
            fill
            className="object-cover mix-blend-overlay opacity-40"
            priority
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Incentive Vietnam รับจัดทริป ทัวร์เวียดนาม กรุ๊ปส่วนตัว & Corporate Team Building
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            บริการจัด Private Tour เวียดนามครบวงจร ดูงาน ท่องเที่ยวประจำปี สำหรับองค์กรและครอบครัว โดยทีมงานมืออาชีพประสบการณ์กว่า 15 ปี
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/programs"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              ดูแพ็กเกจทัวร์
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              ปรึกษาจัดกรุ๊ปเหมา
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex justify-center mb-2">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <div className="text-3xl font-bold text-slate-900">500+</div>
              <div className="text-slate-600">ลูกค้าองค์กร</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <div className="text-3xl font-bold text-slate-900">15+</div>
              <div className="text-slate-600">ปีประสบการณ์</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Globe className="h-10 w-10 text-primary" />
              </div>
              <div className="text-3xl font-bold text-slate-900">20+</div>
              <div className="text-slate-600">จุดหมายปลายทาง</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Star className="h-10 w-10 text-primary" />
              </div>
              <div className="text-3xl font-bold text-slate-900">4.9/5</div>
              <div className="text-slate-600">คะแนนลูกค้า</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Vietnam? Section - NEW */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              ทำไมต้องเลือกจัดทริปเวียดนาม?
            </h2>
            <p className="text-lg text-slate-600">
              จุดหมายปลายทางที่ลงตัวสำหรับทัวร์กรุ๊ปส่วนตัวและทริปองค์กร
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                เดินทางใกล้ บินไม่นาน
              </h3>
              <p className="text-slate-600">
                ใช้เวลาเดินทางเพียง 1.5 - 2 ชั่วโมง จากกรุงเทพฯ เหมาะสำหรับทริปสั้นและทริปยาว
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                ความคุ้มค่า Best Value
              </h3>
              <p className="text-slate-600">
                อาหารอร่อย ที่พักหรู และกิจกรรมหลากหลายในราคาที่สบายกระเป๋ากว่าประเทศอื่น
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                ภูมิประเทศหลากหลาย
              </h3>
              <p className="text-slate-600">
                จากซาปา ฮาลอง ดานัง ไปจนถึงฟูโกว๊ก ตอบโจทย์ทั้ง Adventure และ Luxury
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      {featuredPrograms.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                โปรแกรมทัวร์เวียดนามแนะนำ (Featured Private Tours)
              </h2>
              <p className="text-lg text-slate-600">
                แพ็กเกจทัวร์ส่วนตัวที่ได้รับความนิยมสูงสุด
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPrograms.map((program) => (
                <article
                  key={program.id}
                >
                  <Link
                    href={`/programs/${program.slug}`}
                    className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow block"
                  >
                    <div className="relative h-48 bg-slate-200">
                      <Image
                        src={program.featured_image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
                        alt={`${program.title} - ทัวร์เวียดนามส่วนตัว | Private Tour Vietnam`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {program.is_featured && (
                        <div className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          แนะนำ
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        {program.title}
                      </h3>
                      {program.subtitle && (
                        <p className="text-slate-600 text-sm mb-4">{program.subtitle}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm text-slate-500">{program.duration_days} วัน</span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-slate-500">เริ่มต้น</div>
                          <div className="text-lg font-bold text-primary">
                            {formatCurrency(program.price_start)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/programs"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
              >
                ดูโปรแกรมทัวร์ทั้งหมด
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Interests/Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              สไตล์การท่องเที่ยวที่คุณสนใจ
            </h2>
            <p className="text-lg text-slate-600">
              เลือกรูปแบบทัวร์ที่ตรงใจสำหรับกรุ๊ปของคุณ
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {topInterests.map((interest) => (
              <Link
                key={interest.slug}
                href={`/interests/${interest.slug}`}
                className="group bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                {interest.icon && <div className="text-4xl mb-3">{interest.icon}</div>}
                <h3 className="font-semibold text-slate-900 group-hover:text-primary transition-colors">
                  {interest.short_name_th || interest.name_th}
                </h3>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/interests" className="text-primary font-semibold hover:opacity-80 transition-opacity">
              ดูสไตล์การท่องเที่ยวทั้งหมด →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              ทำไมต้องเลือก Incentive Vietnam?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">ประสบการณ์กว่า 15 ปี</h3>
              <p className="text-slate-600">
                ความเชี่ยวชาญในการจัดทัวร์เวียดนามแบบส่วนตัว และ Incentive Trip สำหรับองค์กร
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">ออกแบบเฉพาะกรุ๊ป Tailor-made</h3>
              <p className="text-slate-600">
                ปรับแต่งโปรแกรมทัวร์ตามความต้องการ งบประมาณ และวัตถุประสงค์ของบริษัทคุณ
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">ดูแลตลอด 24/7</h3>
              <p className="text-slate-600">
                ทีมงานมืออาชีพพร้อมดูแลทุกขั้นตอน จากวางแผนจนจบทริป
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - NEW */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              คำถามที่พบบ่อยเกี่ยวกับ ทัวร์เวียดนาม กรุ๊ปส่วนตัว (FAQ)
            </h2>
            <p className="text-lg text-slate-600">
              คำตอบสำหรับคำถามยอดนิยมเกี่ยวกับการจัด Private Tour เวียดนาม
            </p>
          </div>

          <div className="space-y-4">
            <details className="bg-white rounded-lg shadow-md group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-semibold text-lg text-slate-900 flex items-center">
                  <HelpCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  รับจัดทัวร์เวียดนามแบบส่วนตัวเริ่มที่กี่ท่าน?
                </span>
                <ChevronDown className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-6 pb-6 text-slate-600">
                <p>
                  เรารับจัดตั้งแต่กรุ๊ปครอบครัวขนาดเล็ก (4-6 ท่าน) ไปจนถึงกรุ๊ปองค์กรขนาดใหญ่ (100+ ท่าน) 
                  พร้อมดูแลแบบ Private VIP ทุกความต้องการ
                </p>
              </div>
            </details>

            <details className="bg-white rounded-lg shadow-md group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-semibold text-lg text-slate-900 flex items-center">
                  <HelpCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  สามารถปรับเปลี่ยนโปรแกรมทัวร์ได้หรือไม่?
                </span>
                <ChevronDown className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-6 pb-6 text-slate-600">
                <p>
                  ได้แน่นอนครับ จุดเด่นของ Incentive Vietnam คือการออกแบบโปรแกรมแบบ Tailor-made 
                  ตามความต้องการและงบประมาณของคุณ ไม่ว่าจะเป็นเปลี่ยนโรงแรม เพิ่มกิจกรรม หรือปรับเส้นทาง
                </p>
              </div>
            </details>

            <details className="bg-white rounded-lg shadow-md group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-semibold text-lg text-slate-900 flex items-center">
                  <HelpCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  คนไทยไปเวียดนามต้องขอวีซ่าไหม?
                </span>
                <ChevronDown className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-6 pb-6 text-slate-600">
                <p>
                  นักท่องเที่ยวชาวไทยสามารถเดินทางเข้าเวียดนามได้โดยไม่ต้องขอวีซ่า 
                  และพำนักได้นานสูงสุด 30 วัน ทำให้สะดวกและประหยัดค่าใช้จ่าย
                </p>
              </div>
            </details>

            <details className="bg-white rounded-lg shadow-md group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-semibold text-lg text-slate-900 flex items-center">
                  <HelpCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  ใช้เวลาเดินทางจากไทยไปเวียดนามนานแค่ไหน?
                </span>
                <ChevronDown className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-6 pb-6 text-slate-600">
                <p>
                  เที่ยวบินจากกรุงเทพฯ ใช้เวลาประมาณ 1.5 - 2 ชั่วโมง ไปยังเมืองหลักอย่าง ฮานอย โฮจิมินห์ และดานัง 
                  เหมาะมากสำหรับทริปสั้นวันหยุด
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            พร้อมจัดทริปเวียดนามแบบส่วนตัวแล้วหรือยัง?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            ปรึกษาฟรี! บอกความต้องการ ทีมงานจะออกแบบโปรแกรมทัวร์เฉพาะกรุ๊ปคุณ
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors shadow-lg"
          >
            ติดต่อปรึกษาฟรี
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Structured Data - TravelAgency */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Incentive Vietnam",
            "description": "รับจัด Private Tour เวียดนาม ทัวร์กรุ๊ปส่วนตัว และ Corporate Team Building โดยทีมงานมืออาชีพ ประสบการณ์กว่า 15 ปี",
            "url": "https://incentivevietnam.in.th",
            "areaServed": {
              "@type": "Country",
              "name": "Vietnam"
            },
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "500"
            }
          })
        }}
      />

      {/* Structured Data - FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "รับจัดทัวร์เวียดนามแบบส่วนตัวเริ่มที่กี่ท่าน?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "เรารับจัดตั้งแต่กรุ๊ปครอบครัวขนาดเล็ก (4-6 ท่าน) ไปจนถึงกรุ๊ปองค์กรขนาดใหญ่ (100+ ท่าน) พร้อมดูแลแบบ Private VIP ทุกความต้องการ"
                }
              },
              {
                "@type": "Question",
                "name": "สามารถปรับเปลี่ยนโปรแกรมทัวร์ได้หรือไม่?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "ได้แน่นอนครับ จุดเด่นของ Incentive Vietnam คือการออกแบบโปรแกรมแบบ Tailor-made ตามความต้องการและงบประมาณของคุณ ไม่ว่าจะเป็นเปลี่ยนโรงแรม เพิ่มกิจกรรม หรือปรับเส้นทาง"
                }
              },
              {
                "@type": "Question",
                "name": "คนไทยไปเวียดนามต้องขอวีซ่าไหม?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "นักท่องเที่ยวชาวไทยสามารถเดินทางเข้าเวียดนามได้โดยไม่ต้องขอวีซ่า และพำนักได้นานสูงสุด 30 วัน ทำให้สะดวกและประหยัดค่าใช้จ่าย"
                }
              },
              {
                "@type": "Question",
                "name": "ใช้เวลาเดินทางจากไทยไปเวียดนามนานแค่ไหน?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "เที่ยวบินจากกรุงเทพฯ ใช้เวลาประมาณ 1.5 - 2 ชั่วโมง ไปยังเมืองหลักอย่าง ฮานอย โฮจิมินห์ และดานัง เหมาะมากสำหรับทริปสั้นวันหยุด"
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
