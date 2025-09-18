"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Mail,
  Phone,
  Instagram,
  Camera,
  Globe,
  Users,
  ArrowRight,
  CheckCircle,
  Palette,
  Video,
  Code,
} from "lucide-react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTiktok } from '@fortawesome/free-brands-svg-icons'

export default function Page() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        }
      })
    }, observerOptions)

    const elements = document.querySelectorAll(".fade-in")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#ffffff' }}>
      {/* Banner - Imagen responsive */}
      <section className="w-full">
        <img 
          src="/banner.png" 
          alt="Halo Studio Banner" 
          className="w-full h-auto object-cover max-h-screen"
        />
      </section>

      {/* Qué Hacemos - Nueva sección con contenido del banner anterior */}
      <section className="py-20 px-4" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 fade-in">
            {/* Logo de Halo Studio - Responsive */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto mb-6 rounded-full border-2 sm:border-4 overflow-hidden" style={{ borderColor: '#f16616' }}>
              <img 
                src="/logo.png" 
                alt="Halo Studio Logo" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="font-baron text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 fade-in" style={{ color: '#0a0a0a' }}>
            hal<span className="capitalize-o">O</span>{" "}
            <span className="font-glacial uppercase tracking-wider">STUDIO</span>
          </h1>

          <p className="font-glacial text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto px-4 fade-in" style={{ color: '#0a0a0a' }}>
            Creamos contenido que conecta, páginas web que convierten y estrategias digitales que impulsan tu marca.
          </p>

          <Button
            size="lg"
            className="px-8 py-4 text-lg font-glacial fade-in hover:shadow-lg transition-all duration-300"
            style={{ backgroundColor: '#f16616', color: '#ffffff' }}
            onClick={() => document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" })}
          >
            Descubre nuestros servicios
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          {/* Grid de servicios destacados - Responsive */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 px-4">
            <div className="p-4 sm:p-6 rounded-lg fade-in" style={{ backgroundColor: '#5f8b8f20' }}>
              <Palette className="h-10 sm:h-12 w-10 sm:w-12 mx-auto mb-3 sm:mb-4" style={{ color: '#5f8b8f' }} />
              <h3 className="font-baron text-base sm:text-lg mb-2" style={{ color: '#0a0a0a' }}>
                c<span className="capitalize-o">o</span>ntent marketing
              </h3>
              <p className="font-glacial text-xs sm:text-sm" style={{ color: '#0a0a0a' }}>Estrategias de contenido que conectan</p>
            </div>
            <div className="p-4 sm:p-6 rounded-lg fade-in" style={{ backgroundColor: '#f1661620' }}>
              <Video className="h-10 sm:h-12 w-10 sm:w-12 mx-auto mb-3 sm:mb-4" style={{ color: '#f16616' }} />
              <h3 className="font-baron text-base sm:text-lg mb-2" style={{ color: '#0a0a0a' }}>
                pr<span className="capitalize-o">o</span>ducci<span className="capitalize-o">ó</span>n audi<span className="capitalize-o">o</span>visual
              </h3>
              <p className="font-glacial text-xs sm:text-sm" style={{ color: '#0a0a0a' }}>Videos y fotografía profesional</p>
            </div>
            <div className="p-4 sm:p-6 rounded-lg fade-in sm:col-span-2 md:col-span-1" style={{ backgroundColor: '#b4cdba' }}>
              <Code className="h-10 sm:h-12 w-10 sm:w-12 mx-auto mb-3 sm:mb-4" style={{ color: '#5f8b8f' }} />
              <h3 className="font-baron text-base sm:text-lg mb-2" style={{ color: '#0a0a0a' }}>
                des<span className="capitalize-o">a</span>rr<span className="capitalize-o">o</span>ll<span className="capitalize-o">o</span> web
              </h3>
              <p className="font-glacial text-xs sm:text-sm" style={{ color: '#0a0a0a' }}>Sitios web que convierten</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section className="py-20 px-4" style={{ backgroundColor: '#5f8b8f' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-baron text-4xl md:text-5xl text-center mb-16 fade-in" style={{ color: '#cbdbcf' }}>
            qui<span className="capitalize-o">é</span>nes s<span className="capitalize-o">o</span>m<span className="capitalize-o">o</span>s
          </h2>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto px-4">
            {/* Socia 1 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 fade-in" style={{ backgroundColor: '#cbdbcf' }}>
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 mx-auto mb-4 sm:mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5f8b8f30' }}>
                  <Users className="h-12 sm:h-14 md:h-16 w-12 sm:w-14 md:w-16" style={{ color: '#5f8b8f' }} />
                </div>
                <h3 className="font-baron text-2xl mb-4" style={{ color: '#0a0a0a' }}>
                  s<span className="capitalize-o">o</span>cia 1
                </h3>
                <div className="space-y-2 font-glacial">
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#5f8b8f', color: '#cbdbcf' }}>
                    Community Management
                  </p>
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#b4cdba', color: '#5f8b8f' }}>
                    Estrategia Digital
                  </p>
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#5f8b8f20', color: '#5f8b8f' }}>
                    Creación de Contenido
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Socia 2 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 fade-in" style={{ backgroundColor: '#b4cdba' }}>
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 mx-auto mb-4 sm:mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5f8b8f30' }}>
                  <Camera className="h-12 sm:h-14 md:h-16 w-12 sm:w-14 md:w-16" style={{ color: '#5f8b8f' }} />
                </div>
                <h3 className="font-baron text-2xl mb-4" style={{ color: '#0a0a0a' }}>
                  s<span className="capitalize-o">o</span>cia 2
                </h3>
                <div className="space-y-2 font-glacial">
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#5f8b8f', color: '#cbdbcf' }}>
                    Fotografía
                  </p>
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#f16616', color: '#ffffff' }}>
                    Producción Audiovisual
                  </p>
                  <p className="px-3 py-1 rounded-full inline-block text-sm" style={{ backgroundColor: '#5f8b8f20', color: '#5f8b8f' }}>
                    Diseño Web
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20 px-4" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-baron text-4xl md:text-5xl text-center mb-16 fade-in" style={{ color: '#0a0a0a' }}>
            servici<span className="capitalize-o">o</span>s
          </h2>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4">
            {/* Community Management - Fondo #5f8b8f */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 fade-in" style={{ backgroundColor: '#5f8b8f' }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 mb-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#cbdbcf20' }}>
                  <Users className="h-8 w-8" style={{ color: '#cbdbcf' }} />
                </div>
                <h3 className="font-baron text-2xl mb-4" style={{ color: '#cbdbcf' }}>
                  c<span className="capitalize-o">o</span>mmunity management
                </h3>
                <p className="font-glacial mb-6" style={{ color: '#cbdbcf' }}>
                  Planificación mensual y manejo profesional de redes sociales (Instagram, Facebook, TikTok).
                </p>
                <ul className="space-y-2 font-glacial text-sm" style={{ color: '#cbdbcf' }}>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Planificación de contenido
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Gestión de redes sociales
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Interacción con audiencia
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Creación de Contenido - Fondo #f16616 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 fade-in" style={{ backgroundColor: '#f16616' }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 mb-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#cbdbcf20' }}>
                  <Camera className="h-8 w-8" style={{ color: '#cbdbcf' }} />
                </div>
                <h3 className="font-baron text-2xl mb-4" style={{ color: '#cbdbcf' }}>
                  creaci<span className="capitalize-o">ó</span>n de c<span className="capitalize-o">o</span>ntenid<span className="capitalize-o">o</span>
                </h3>
                <p className="font-glacial mb-6" style={{ color: '#cbdbcf' }}>
                  Fotografía profesional y videos con edición completa para tu marca.
                </p>
                <ul className="space-y-2 font-glacial text-sm" style={{ color: '#cbdbcf' }}>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> 1 video semanal + fotografías
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Edición profesional
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Contenido optimizado
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Páginas Web - Fondo #b4cdba */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 fade-in sm:col-span-1 md:col-span-2 lg:col-span-1" style={{ backgroundColor: '#b4cdba' }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 mb-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#5f8b8f20' }}>
                  <Globe className="h-8 w-8" style={{ color: '#5f8b8f' }} />
                </div>
                <h3 className="font-baron text-2xl mb-4" style={{ color: '#5f8b8f' }}>
                  páginas web
                </h3>
                <p className="font-glacial mb-6" style={{ color: '#5f8b8f' }}>
                  Sitios web modernos, responsivos y optimizados para conversión.
                </p>
                <ul className="space-y-2 font-glacial text-sm" style={{ color: '#5f8b8f' }}>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Diseño responsivo
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Optimización SEO
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" /> Hosting incluido
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-20 px-4" style={{ backgroundColor: '#b4cdba' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-baron text-4xl md:text-5xl text-center mb-16 fade-in" style={{ color: '#5f8b8f' }}>
            c<span className="capitalize-o">o</span>ntact<span className="capitalize-o">o</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 px-4">
            {/* Formulario de Contacto */}
            <div className="fade-in">
              <form className="space-y-6">
                <div>
                  <Input 
                    placeholder="Tu nombre" 
                    className="font-glacial border-2 text-lg p-4"
                    style={{ 
                      backgroundColor: '#ffffff', 
                      borderColor: '#5f8b8f',
                      color: '#0a0a0a'
                    }} 
                  />
                </div>
                <div>
                  <Input 
                    type="email" 
                    placeholder="Tu email" 
                    className="font-glacial border-2 text-lg p-4"
                    style={{ 
                      backgroundColor: '#ffffff', 
                      borderColor: '#5f8b8f',
                      color: '#0a0a0a'
                    }} 
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Cuéntanos sobre tu proyecto..."
                    rows={5}
                    className="font-glacial resize-none border-2 text-lg p-4"
                    style={{ 
                      backgroundColor: '#ffffff', 
                      borderColor: '#5f8b8f',
                      color: '#0a0a0a'
                    }}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full font-glacial text-lg py-4 hover:shadow-lg transition-all duration-300"
                  size="lg"
                  style={{ 
                    backgroundColor: '#5f8b8f', 
                    color: '#ffffff'
                  }}
                >
                  Enviar mensaje
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Información de Contacto */}
            <div className="fade-in">
              <div className="space-y-8">
                <div>
                  <h3 className="font-baron text-2xl mb-4" style={{ color: '#5f8b8f' }}>
                    enc<span className="capitalize-o">o</span>ntrán<span className="capitalize-o">o</span>s
                  </h3>
                  <div className="space-y-4 font-glacial" style={{ color: '#5f8b8f' }}>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5" style={{ color: '#f16616' }} />
                      <span>hola@halostudio.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5" style={{ color: '#f16616' }} />
                      <span>+54 9 11 1234-5678</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-baron text-2xl mb-4" style={{ color: '#5f8b8f' }}>
                    síguenos
                  </h3>
                  <div className="flex space-x-3 sm:space-x-4">
                    <div 
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1"
                      style={{ backgroundColor: '#f16616' }}
                    >
                      <Instagram className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: '#ffffff' }} />
                    </div>
                    <div 
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1"
                      style={{ backgroundColor: '#5f8b8f' }}
                    >
                      <FontAwesomeIcon icon={faTiktok} className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: '#cbdbcf' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4" style={{ backgroundColor: '#0a0a0a' }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-glacial" style={{ color: '#ffffff' }}>
            © 2025{" "}
            <span className="font-baron">
              hal<span className="capitalize-o">O</span>{" "}
              <span className="font-glacial uppercase tracking-wider">STUDIO</span>
            </span>
            . Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
