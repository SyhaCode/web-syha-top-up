import Head from 'next/head'
import type { NextPage } from 'next'
import { useMemo, useState } from 'react'
import type { ComponentType } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Gem,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wallet,
  Users,
} from 'lucide-react'
import styles from '../styles/syhaTopUp.module.css'

type DiamondPackage = {
  id: string
  amount: number
  price: number
  bonus?: number
  isFavorite?: boolean
}

type PaymentMethod = {
  id: string
  label: string
  description: string
  icon: ComponentType<{ className?: string; size?: number; color?: string }>
}

const diamondPackages: DiamondPackage[] = [
  { id: 'd50', amount: 50, price: 12000 },
  { id: 'd86', amount: 86, price: 19000, bonus: 8 },
  { id: 'd172', amount: 172, price: 36000, bonus: 16 },
  { id: 'd257', amount: 257, price: 53000, bonus: 25, isFavorite: true },
  { id: 'd344', amount: 344, price: 72000, bonus: 32 },
  { id: 'd429', amount: 429, price: 89000, bonus: 43 },
  { id: 'd514', amount: 514, price: 109000, bonus: 51 },
  { id: 'd706', amount: 706, price: 145000, bonus: 70 },
  { id: 'd875', amount: 875, price: 175000, bonus: 87 },
  { id: 'd963', amount: 963, price: 192000, bonus: 96 },
  { id: 'd1412', amount: 1412, price: 275000, bonus: 141 },
  { id: 'd2195', amount: 2195, price: 420000, bonus: 220 },
  { id: 'd3688', amount: 3688, price: 695000, bonus: 370 },
]

const paymentMethods: PaymentMethod[] = [
  {
    id: 'ewallet',
    label: 'E-Wallet',
    description: 'Dana, OVO, GoPay, ShopeePay',
    icon: Wallet,
  },
  {
    id: 'qris',
    label: 'QRIS',
    description: 'Scan sekali untuk semua bank & dompet',
    icon: Smartphone,
  },
  {
    id: 'virtual-account',
    label: 'Virtual Account',
    description: 'BCA, BRI, Mandiri, BNI',
    icon: CreditCard,
  },
]

const highlights = [
  {
    icon: ShieldCheck,
    title: '100% Aman',
    description: 'Server terenkripsi, transaksi legal & diawasi langsung oleh tim Syha.',
  },
  {
    icon: Clock,
    title: 'Instan',
    description: 'Diamonds masuk rata-rata hanya dalam 60 detik setelah pembayaran.',
  },
  {
    icon: Sparkles,
    title: 'Bonus Eksklusif',
    description: 'Cashback dan bonus diamonds untuk paket tertentu setiap minggu.',
  },
]

const steps = [
  {
    title: 'Isi User ID & Zone ID',
    description: 'Buka profil Mobile Legends Anda, salin User ID dan Zone ID, lalu masukkan ke form.',
  },
  {
    title: 'Pilih Paket & Metode',
    description: 'Ambil paket diamonds favorit dan pilih metode pembayaran yang paling nyaman.',
  },
  {
    title: 'Selesaikan Pembayaran',
    description: 'Bayar sesuai instruksi. Proses otomatis memastikan diamonds langsung terkirim.',
  },
  {
    title: 'Nikmati Diamonds',
    description: 'Refresh lobby atau cek inbox in-game. Tim support siap membantu 24 jam.',
  },
]

const testimonials = [
  {
    name: 'Rehan Putra',
    role: 'Pro Player',
    message: 'Top up tercepat yang pernah saya coba. Order jam 2 pagi pun tetap dilayani.',
  },
  {
    name: 'Salsabila',
    role: 'Content Creator',
    message: 'Suka banget sama desainnya. Cepat, rapi, dan bonusnya bikin hemat.',
  },
  {
    name: 'Andra Wijaya',
    role: 'MLBB Enthusiast',
    message: 'Support CS responsif banget. Salah input ID langsung dibantu sampai selesai.',
  },
]

const faqs = [
  {
    question: 'Bagaimana cara cek User ID & Zone ID?',
    answer:
      'Masuk ke profil Mobile Legends Anda lalu tekan ikon informasi. Di sana tertera User ID dan Zone ID (empat digit).',
  },
  {
    question: 'Berapa lama proses top up?',
    answer:
      'Umumnya kurang dari 5 menit. Jika lebih dari 10 menit, hubungi tim CS kami dan sertakan bukti pembayaran.',
  },
  {
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer:
      'Kami menerima e-wallet populer, QRIS, dan virtual account bank besar. Semua metode aktif 24 jam.',
  },
]

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

const SyhaTopUpPage: NextPage = () => {
  const [playerId, setPlayerId] = useState('')
  const [zoneId, setZoneId] = useState('')
  const [selectedPackageId, setSelectedPackageId] = useState<string>(diamondPackages[2].id)
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>(paymentMethods[0].id)
  const [isProcessing, setIsProcessing] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const selectedPackage = useMemo(
    () => diamondPackages.find((pkg) => pkg.id === selectedPackageId) ?? diamondPackages[0],
    [selectedPackageId],
  )

  const selectedPayment = useMemo(
    () => paymentMethods.find((method) => method.id === selectedPaymentId) ?? paymentMethods[0],
    [selectedPaymentId],
  )

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!playerId.trim() || !zoneId.trim()) {
      setErrorMessage('Mohon isi User ID dan Zone ID Mobile Legends Anda.')
      return
    }

    if (playerId.trim().length < 5 || zoneId.trim().length < 3) {
      setErrorMessage('Cek kembali User ID (min. 5 digit) dan Zone ID (min. 3 digit).')
      return
    }

    setErrorMessage(null)
    setIsProcessing(true)
    setSuccessMessage(null)

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    setTimeout(() => {
      setIsProcessing(false)
      setSuccessMessage(
        `Top up ${selectedPackage.amount} diamonds berhasil diproses. Silakan cek akun Mobile Legends Anda!`,
      )
      setPlayerId('')
      setZoneId('')
    }, 1700)
  }

  return (
    <div className={styles.page}>
      <Head>
        <title>Syha Top Up | Diamonds Mobile Legends</title>
        <meta
          name="description"
          content="Syha Top Up menyediakan layanan top up Mobile Legends modern, elegan, dan responsif dengan proses instan."
        />
      </Head>

      <header className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.brand}>
            <div className={styles.brandIcon}>
              <Gem size={26} color="#ffffff" />
            </div>
            <div className={styles.brandCopy}>
              <span className={styles.brandTag}>Syha Top Up</span>
              <span className={styles.brandTitle}>Mobile Legends Diamonds</span>
            </div>
          </div>

          <nav className={styles.navLinks}>
            <a href="#topup">Top Up</a>
            <a href="#benefits">Keunggulan</a>
            <a href="#steps">Cara Kerja</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a href="#topup" className={styles.navCta}>
            Top Up Sekarang
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} id="home">
          <div>
            <span className={styles.badge}>
              <Sparkles size={16} color="#c4b5fd" />
              Premium MLBB Partner
            </span>
            <h1 className={styles.heroTitle}>
              Top up Mobile Legends yang modern, elegan, dan siap menemani push rank Anda.
            </h1>
            <p className={styles.heroSubtitle}>
              Nikmati proses instan, harga terbaik, dan dukungan pelanggan 24/7. Syha Top Up dibuat
              untuk gamer yang menginginkan pengalaman premium.
            </p>
            <div className={styles.heroActions}>
              <a href="#topup" className={styles.buttonPrimary}>
                Mulai Top Up
                <ArrowRight size={18} />
              </a>
              <div className={styles.heroAssurance}>
                <ShieldCheck size={18} color="#34d399" />
                Enkripsi &amp; Garansi Refund
              </div>
            </div>
            <div className={styles.highlightGrid}>
              {highlights.map((item) => (
                <div key={item.title} className={styles.highlightCard}>
                  <item.icon size={22} color="#c4b5fd" />
                  <p className={styles.highlightTitle}>{item.title}</p>
                  <p className={styles.highlightText}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.heroWidget}>
            <span className={styles.widgetBadge}>
              <Star size={16} color="#ede9fe" />
              Promo Pekan Ini
            </span>
            <h2 style={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
              Bonus hingga 15% Diamonds
            </h2>
            <div className={styles.widgetCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '12px', color: 'rgba(148,163,184,0.7)' }}>Metode Terpopuler</p>
                  <p style={{ fontSize: '16px', color: '#fff', fontWeight: 600 }}>E-Wallet Instan</p>
                </div>
                <Wallet size={22} color="#c4b5fd" />
              </div>
              <p style={{ fontSize: '12px', color: 'rgba(226,232,240,0.72)', lineHeight: 1.7 }}>
                Dana, OVO, GoPay, dan ShopeePay dengan cashback hingga Rp20.000.
              </p>
            </div>
            <div className={styles.widgetCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '12px', color: 'rgba(148,163,184,0.7)' }}>Order sukses hari ini</p>
                  <p style={{ fontSize: '16px', color: '#fff', fontWeight: 600 }}>4.892 transaksi</p>
                </div>
                <Users size={22} color="#c4b5fd" />
              </div>
              <div style={{ height: 6, borderRadius: 999, background: 'rgba(148,163,184,0.18)' }}>
                <div
                  style={{
                    width: '74%',
                    height: '100%',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg,#a855f7,#6366f1,#3b82f6)',
                  }}
                />
              </div>
              <p style={{ fontSize: '11px', color: 'rgba(148,163,184,0.72)' }}>
                99% selesai kurang dari 3 menit.
              </p>
            </div>
            <p className={styles.widgetFooter}>
              Garansi uang kembali jika diamonds tidak masuk dalam 15 menit. Support 24/7 siap membantu Anda.
            </p>
          </aside>
        </section>

        <section className={styles.topupSection} id="topup">
          <form onSubmit={handleSubmit} className={styles.formCard}>
            <header className={styles.cardHeader}>
              <span className={styles.cardBadge}>
                <Gem size={14} color="#c4b5fd" />
                Form Top Up
              </span>
              <h2 className={styles.cardTitle}>Lengkapi data akun</h2>
              <p className={styles.cardParagraph}>
                Pastikan User ID &amp; Zone ID sudah benar sebelum melakukan pembayaran. Diamonds akan
                langsung dikirim ke data berikut.
              </p>
            </header>

            {successMessage && (
              <div className={`${styles.alert} ${styles.alertSuccess}`}>
                <CheckCircle2 size={18} color="#4ade80" />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className={`${styles.alert} ${styles.alertError}`}>
                <MessageCircle size={18} color="#fca5a5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className={styles.inputGrid}>
              <label className={styles.inputGroup}>
                <span className={styles.inputLabel}>User ID</span>
                <input
                  className={styles.textInput}
                  value={playerId}
                  onChange={(event) => setPlayerId(event.target.value)}
                  placeholder="Contoh: 123456789"
                />
              </label>

              <label className={styles.inputGroup}>
                <span className={styles.inputLabel}>Zone ID</span>
                <input
                  className={styles.textInput}
                  value={zoneId}
                  onChange={(event) => setZoneId(event.target.value)}
                  placeholder="Contoh: 1234"
                />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>Paket Diamonds</h3>
              <span
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(168,85,247,0.2)',
                  color: '#ede9fe',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Bonus hingga +100
              </span>
            </div>

            <div className={styles.packagesGrid}>
              {diamondPackages.map((pkg) => {
                const isActive = pkg.id === selectedPackageId
                const packageClass = isActive
                  ? `${styles.package} ${styles.packageActive}`
                  : styles.package
                return (
                  <button
                    type="button"
                    key={pkg.id}
                    className={packageClass}
                    onClick={() => setSelectedPackageId(pkg.id)}
                  >
                    {pkg.isFavorite && <span className={styles.badgeFlag}>Favorit</span>}
                    <span className={styles.packageAmount}>
                      {pkg.amount.toLocaleString('id-ID')} Diamonds
                    </span>
                    <span className={styles.packagePrice}>{formatCurrency(pkg.price)}</span>
                    {pkg.bonus ? (
                      <span className={styles.packageBonus}>Bonus +{pkg.bonus}</span>
                    ) : (
                      <span className={styles.packageRegular}>Tanpa Bonus</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div style={{ marginTop: 28 }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', marginBottom: 14 }}>
                Metode Pembayaran
              </h3>
              <div className={styles.paymentGrid}>
                {paymentMethods.map((method) => {
                  const isActive = method.id === selectedPaymentId
                  const paymentClass = isActive
                    ? `${styles.payment} ${styles.paymentActive}`
                    : styles.payment
                  return (
                    <button
                      type="button"
                      key={method.id}
                      className={paymentClass}
                      onClick={() => setSelectedPaymentId(method.id)}
                    >
                      <div className={styles.paymentIcon}>
                        <method.icon size={20} color="#c4b5fd" />
                      </div>
                      <div>
                        <p className={styles.paymentLabel}>{method.label}</p>
                        <p className={styles.paymentDescription}>{method.description}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <button type="submit" className={styles.submitButton} disabled={isProcessing}>
              {isProcessing ? 'Memproses pembayaran...' : 'Top Up Sekarang'}
              {!isProcessing && <ChevronRight size={18} />}
            </button>
            <p className={styles.disclaimer}>
              Dengan melanjutkan, Anda menyetujui syarat dan ketentuan Syha Top Up.
            </p>
          </form>

          <aside className={styles.summaryCard}>
            <header className={styles.cardHeader}>
              <span className={styles.cardBadge}>
                <Gem size={14} color="#c4b5fd" />
                Ringkasan Order
              </span>
              <h2 className={styles.cardTitle}>Diamonds Anda</h2>
            </header>
            <div className={styles.summaryGrid}>
              <div className={styles.summaryRow}>
                <span>Paket</span>
                <strong>
                  {selectedPackage.amount.toLocaleString('id-ID')} Diamonds
                </strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Total Diamonds</span>
                <strong>
                  {selectedPackage.amount}
                  {selectedPackage.bonus ? ` + ${selectedPackage.bonus}` : ''}
                </strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Metode</span>
                <strong>{selectedPayment.label}</strong>
              </div>
            </div>

            <div className={styles.totalBox}>
              <div className={styles.summaryRow}>
                <span>Total Bayar</span>
                <span className={styles.totalAmount}>{formatCurrency(selectedPackage.price)}</span>
              </div>
              <p className={styles.smallNote}>
                Harga termasuk pajak &amp; biaya admin. Bonus akan otomatis dikirim bersama diamonds.
              </p>
            </div>

            <div className={styles.miniCards}>
              <div className={styles.miniCard}>
                <ShieldCheck size={18} color="#c4b5fd" />
                <strong style={{ display: 'block', marginTop: 6, color: '#fff' }}>Garansi 100%</strong>
                Diamonds belum masuk 15 menit? Refund penuh atau double diamonds.
              </div>
              <div className={styles.miniCard}>
                <Clock size={18} color="#c4b5fd" />
                <strong style={{ display: 'block', marginTop: 6, color: '#fff' }}>Support 24/7</strong>
                Hubungi kami via WhatsApp 0812-0000-0000 atau Discord Syha Top Up.
              </div>
            </div>

            <div className={styles.tipsCard}>
              <MessageCircle size={18} color="#ede9fe" />
              <p style={{ marginTop: 12 }}>
                Setelah pembayaran, buka kembali game dan cek inbox untuk klaim diamonds. Jika belum masuk,
                refresh lobby atau hubungi CS kami.
              </p>
            </div>
          </aside>
        </section>

        <section id="benefits" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Kenapa player memilih Syha Top Up?</h2>
              <p className={styles.sectionLead}>
                Kami bukan hanya menyediakan diamonds, tetapi juga pengalaman transaksi premium untuk
                seluruh player Mobile Legends.
              </p>
            </div>
            <a href="#topup" className={styles.sectionAction}>
              Lihat Paket Diamonds
              <ArrowRight size={16} />
            </a>
          </div>
          <div className={styles.benefitGrid}>
            {highlights.map((item) => (
              <div key={item.title} className={styles.benefitCard}>
                <item.icon size={24} color="#c4b5fd" />
                <p className={styles.benefitTitle}>{item.title}</p>
                <p className={styles.benefitText}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="steps" className={styles.stepsSection}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>4 langkah cepat menuju diamonds kamu</h2>
              <p className={styles.sectionLead}>
                Proses dirancang agar kamu bisa kembali push rank dalam hitungan menit. Ikuti panduan ini
                jika ini pertama kalinya kamu top up di Syha.
              </p>
            </div>
            <a href="#faq" className={styles.sectionAction}>
              Butuh Bantuan?
              <MessageCircle size={16} />
            </a>
          </div>

          <div className={styles.stepsGrid}>
            {steps.map((step, index) => (
              <div key={step.title} className={styles.stepCard} data-step={`0${index + 1}`}>
                <p className={styles.stepTitle}>{step.title}</p>
                <p className={styles.stepText}>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Cerita dari player Syha Top Up</h2>
              <p className={styles.sectionLead}>
                Bergabung bersama ribuan player lain yang sudah menikmati pengalaman top up aman dan
                instan bersama Syha Top Up.
              </p>
            </div>
            <span className={styles.sectionMeta}>
              <Star size={16} color="#fde68a" />
              Rated 4.9 dari 2.300+ review
            </span>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className={styles.testimonialCard}>
                <div className={styles.avatarWrap}>
                  <div className={styles.avatar}>
                    {testimonial.name
                      .split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div className={styles.avatarMeta}>
                    <span className={styles.avatarName}>{testimonial.name}</span>
                    <span className={styles.avatarRole}>{testimonial.role}</span>
                  </div>
                </div>
                <p className={styles.testimonialCopy}>&ldquo;{testimonial.message}&rdquo;</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Pertanyaan yang sering ditanyakan</h2>
              <p className={styles.sectionLead}>
                Jika jawaban yang kamu cari belum tersedia, hubungi tim CS kami kapan pun melalui WhatsApp
                atau Discord resmi Syha Top Up.
              </p>
            </div>
            <a href="https://wa.me/6281200000000" className={styles.sectionAction}>
              Chat WhatsApp
              <ArrowRight size={16} />
            </a>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  {faq.question}
                  <ChevronRight size={16} />
                </summary>
                <div className={styles.faqAnswer}>{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <h2 className={styles.ctaTitle}>Siap push rank ke Mythic Immortal?</h2>
          <p className={styles.ctaText}>
            Dapatkan diamonds yang kamu butuhkan hanya dalam hitungan menit. Syha Top Up mendukung
            player kasual hingga pro team esports.
          </p>
          <div className={styles.ctaActions}>
            <a href="#topup" className={styles.buttonPrimary}>
              Top Up Sekarang
              <ArrowRight size={18} />
            </a>
            <a href="https://wa.me/6281200000000" className={styles.buttonOutline}>
              Hubungi Support
              <MessageCircle size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>&copy; {new Date().getFullYear()} Syha Top Up. Semua hak dilindungi.</p>
          <div className={styles.footerLinks}>
            <a href="#faq">Kebijakan &amp; FAQ</a>
            <a href="mailto:support@syhatopup.id">support@syhatopup.id</a>
            <a href="https://wa.me/6281200000000">WhatsApp Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SyhaTopUpPage
