import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PatientForm from "@/components/PatientForm";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Patient Form Section */}
      <section id="form" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Patient Intake</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complete our intelligent intake form. Our AI will analyze your symptoms 
              and ask relevant follow-up questions to help us better understand your needs.
            </p>
          </div>
          <PatientForm />
        </div>
      </section>

      <FAQ />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
