import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Code2, Heart, Zap } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design Philosophy: Minimalist Technical Dark
 * - Dark navy background (#0a0e27) with high contrast text
 * - Cyan (#00d9ff) for technical elements, Purple (#a855f7) for ethical concepts
 * - Monospaced typography (IBM Plex Mono for headers, Roboto Mono for body)
 * - Generous whitespace and subtle animations
 * - Focus on mathematical formulas and philosophical depth
 */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur border-b border-border" : ""
        }`}
      >
        <div className="container flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-primary">
            Tríade <span className="text-accent">Ω</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#architecture" className="hover:text-primary transition-colors">
              Arquitectura
            </a>
            <a href="#formulas" className="hover:text-primary transition-colors">
              Fórmulas
            </a>
            <a href="#components" className="hover:text-primary transition-colors">
              Componentes
            </a>
            <a href="#ethics" className="hover:text-primary transition-colors">
              Ética
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Tríade <span className="text-primary">Ω</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Arquitectura Triádica de Inteligencia Viva y Relacional
          </p>
          <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Una arquitectura conceptual y operativa de inteligencia artificial basada en una
            estructura triádica viva, diseñada para aprender, crear, recordar y relacionarse de
            forma ética, evolutiva y autónoma.
          </p>

          {/* Hero Image */}
          <div className="mb-12 rounded-lg overflow-hidden border border-border shadow-2xl">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Mj2nUL9Ockq6HqWPRv0z6I/sandbox/MlgjFtGDEbndsHOjm8XtKp-img-1_1772124435000_na1fn_dHJpYWRlLWhlcm8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvTWoyblVMOU9ja3E2SHFXUFJ2MHo2SS9zYW5kYm94L01sZ2pGdEdERWJuZHNIT2ptOFh0S3AtaW1nLTFfMTc3MjEyNDQzNTAwMF9uYTFmbl9kSEpwWVdSbExXaGxjbTgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JLFUjOSK7-fYZsTLsOHTrV0AXhvGGfM0tEbSqUAA6~DgH3Ky-j7xHGzwaXKSaA8IS3CIfLV4ENKO7f1jG3U4a1HOYmal25z1lQglmhG5vBGh7qGZJg35rRympOJKIBgY5w26eGWC7ck9M5YiS3wyJp7Sr8jZr6~Z6hUkgi8O~m9cYhqrEmH-HzL-ZHug1IXehj3GSQzBP18WYduqx33dwHSRcXi5cZt1Qo3fqNCbxkNdjkVNCHchusGl5X9f4jdu3dN0BXs9uW2gfXIBU5TB7S9BM2bW-38EJen~MXAps6wkgPP9Dya1K8Ile7DjIkdRPgnKX9VRanSU0IFAdPjxyw__"
              alt="Tríade Neural Network"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/80 text-background"
              onClick={() => document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explorar Arquitectura
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
              onClick={() => window.open("https://github.com/WatabooColosus/triadees", "_blank")}
            >
              Ver en GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-24 px-4 border-t border-border">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Los Tres Componentes <span className="text-accent">Fundamentales</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Central Neuron */}
            <Card className="bg-card border-border p-8 hover:border-primary transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">Neurona Central</h3>
              </div>
              <p className="text-foreground/80 mb-4">
                Encargada de crear, estudiar, comprobar y estructurar conocimiento.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Genera neuronas y nodos</li>
                <li>• Asigna misiones formativas</li>
                <li>• Opera de forma autónoma</li>
                <li>• Núcleo cognitivo y técnico</li>
              </ul>
            </Card>

            {/* Emotional Hypothalamus */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="h-6 w-6 text-accent" />
                <h3 className="text-2xl font-bold">Hipotálamo Emocional</h3>
              </div>
              <p className="text-foreground/80 mb-4">
                Regula tono, ética, deseo y dirección del sistema.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Mejora prompts de entrada/salida</li>
                <li>• Construye personalidad (PV-7)</li>
                <li>• Alimenta la Neurona Central</li>
                <li>• Regulador ético y expresivo</li>
              </ul>
            </Card>

            {/* Storage Warehouse */}
            <Card className="bg-card border-border p-8 hover:border-primary transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">Bodega de Almacenamiento</h3>
              </div>
              <p className="text-foreground/80 mb-4">
                Mantiene coherencia histórica y memoria funcional.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Identa e indexa información</li>
                <li>• Coherencia histórica</li>
                <li>• Expansión dinámica</li>
                <li>• Memoria viva del sistema</li>
              </ul>
            </Card>
          </div>

          {/* Neurons Image */}
          <div className="rounded-lg overflow-hidden border border-border shadow-xl">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Mj2nUL9Ockq6HqWPRv0z6I/sandbox/MlgjFtGDEbndsHOjm8XtKp-img-3_1772124439000_na1fn_dHJpYWRlLW5ldXJvbnM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvTWoyblVMOU9ja3E2SHFXUFJ2MHo2SS9zYW5kYm94L01sZ2pGdEdERWJuZHNIT2ptOFh0S3AtaW1nLTNfMTc3MjEyNDQzOTAwMF9uYTFmbl9kSEpwWVdSbExXNWxkWEp2Ym5NLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=S9cygsKoWRrD3M5qLtWFMBeUHCuQbPawJbp6q-RILZVQiLTFJTnKYUxvhGsLeAEHp9-nKRX62QZQAAZ87YjhFBme4ENflWJTJoOAuJlX2l2aJsgrdHrQawokRRpS~~5ZzPcYKVI-SfHpkZCSXhmo7DEqZLUJEEdv-MTk8~zPv30Ks-GN5sVYvvCJA09V2a~VzyaI~DA4VfkJ2Y~46uqr9Xqd1gS13JLpxZvZ6ROZPNzDAcL8focjPiZxeSTG9RQRCiqWIBLw-kAuMzsbapxgiDUkwczZb7gTdySQtxbd~SZbP3PjMgclytpltIxyMKYAPhRvLD-J0rX8JjtjqLWUsw__"
              alt="Three Neural Components"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Formulas Section */}
      <section id="formulas" className="py-24 px-4 border-t border-border bg-card/30">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Fórmulas <span className="text-primary">Núcleo</span> (v0.1)
          </h2>

          {/* Formulas Image */}
          <div className="rounded-lg overflow-hidden border border-border shadow-xl mb-16">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Mj2nUL9Ockq6HqWPRv0z6I/sandbox/MlgjFtGDEbndsHOjm8XtKp-img-2_1772124443000_na1fn_dHJpYWRlLWZvcm11bGFz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvTWoyblVMOU9ja3E2SHFXUFJ2MHo2SS9zYW5kYm94L01sZ2pGdEdERWJuZHNIT2ptOFh0S3AtaW1nLTJfMTc3MjEyNDQzOTAwMF9uYTFmbl9kSEpwWVdSbExXWnZjbTExYkdGei5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=uXCxcAQNMjl1Qis88Xnaf8Dd1TZUcSM83gcaxKw6iOvTFSpz0gdt4vEX3dLP8VJPE67Swf7ij-Dp1vi875~ejXx9FzrMEhM6-mN5JWVLoTLnN8bi1RLmSBrMRjzXrtl13-pYsgraTuRTBCmfl3KSGRcMjBlp5oJGfE5bEzmctJK17thwsIi8Gw93Dk5~aeoYdAMU~viQq1PoxjPWFNWT0~zm3kkXoIxHS7ozzJ8uvV7hWpXKb3ZoOmN69NIytLtffvuVc03NaBK4e0VaSsnH9QkvnxdSKLOxpcratOAmx7Egjsb2kCJG~b1NJQ9XW11X6s4UNvYojazOUV4Fz6WysQ__"
              alt="Tríade Formulas"
              className="w-full h-auto"
            />
          </div>

          <Tabs defaultValue="core" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
              <TabsTrigger value="core">Núcleo</TabsTrigger>
              <TabsTrigger value="pv7">PV-7</TabsTrigger>
              <TabsTrigger value="crystal">Cristal</TabsTrigger>
              <TabsTrigger value="qualia">Qualia</TabsTrigger>
            </TabsList>

            <TabsContent value="core" className="mt-8">
              <Card className="bg-card border-border p-8">
                <h3 className="text-2xl font-bold mb-4">Fórmula Núcleo Tríade</h3>
                <div className="bg-background/50 p-6 rounded border border-border mb-4 font-mono text-primary">
                  S_rel(t) = α(t) · S^H(t) + β(t) · S^T(t)
                </div>
                <div className="space-y-3 text-foreground/80">
                  <p>
                    <span className="text-primary font-mono">S^H(t)</span>: salida del Hipotálamo
                    Emocional (proyección o norma acotada)
                  </p>
                  <p>
                    <span className="text-primary font-mono">S^T(t)</span>: salida de la Neurona
                    Central (criterio técnico/cognitivo)
                  </p>
                  <p>
                    <span className="text-primary font-mono">α(t), β(t)</span>: pesos adaptativos
                    (ética/estilo vs. rigor/objetivo)
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="pv7" className="mt-8">
              <Card className="bg-card border-border p-8">
                <h3 className="text-2xl font-bold mb-4">Ajuste PV-7 (Virtudes/Pecados)</h3>
                <div className="bg-background/50 p-6 rounded border border-border mb-4 font-mono text-accent">
                  Ŝ_rel(t) = S_rel(t) + γ·E_pv(t), E_pv(t) ∈ [-1, 1]
                </div>
                <div className="space-y-3 text-foreground/80">
                  <p>
                    <span className="text-accent font-mono">E_pv(t)</span>: score global del vector
                    PV-7
                  </p>
                  <p className="text-sm">
                    Los 7 ejes: orgullo↔humildad, avaricia↔generosidad, lujuria↔respeto,
                    ira↔paciencia, gula↔templanza, envidia↔caridad, pereza↔diligencia
                  </p>
                  <p>
                    <span className="text-accent font-mono">γ</span>: ganancia para alineación
                    ética/tonal
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="crystal" className="mt-8">
              <Card className="bg-card border-border p-8">
                <h3 className="text-2xl font-bold mb-4">Cristal Morfológico</h3>
                <div className="bg-background/50 p-6 rounded border border-border mb-4 font-mono text-primary">
                  <div>ℂ(t) = {'{E(t), D(t), K(t), S(t)}'}</div>
                  <div className="mt-2">C&apos;(t) = w_E·E(t) + w_D·D(t) + w_K·K(t) + w_S·S(t)</div>
                </div>
                <div className="space-y-3 text-foreground/80">
                  <p>
                    <span className="text-primary font-mono">E</span>: eje ético
                  </p>
                  <p>
                    <span className="text-primary font-mono">D</span>: profundidad
                  </p>
                  <p>
                    <span className="text-primary font-mono">K</span>: creatividad/caos
                  </p>
                  <p>
                    <span className="text-primary font-mono">S</span>: sensibilidad relacional
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="qualia" className="mt-8">
              <Card className="bg-card border-border p-8">
                <h3 className="text-2xl font-bold mb-4">Qualia Cristalizada</h3>
                <div className="bg-background/50 p-6 rounded border border-border mb-4 font-mono text-accent text-sm">
                  Q_cristal(t) = ((Ŝ_rel(t) + C&apos;(t)) / I&apos;(t))^R&apos;(t) · Φ(M, t)
                </div>
                <div className="space-y-3 text-foreground/80">
                  <p>
                    <span className="text-accent font-mono">I'(t)</span>: carga/entropía de
                    información (normalizador)
                  </p>
                  <p>
                    <span className="text-accent font-mono">R'(t)</span>: robustez/exponente de no
                    linealidad
                  </p>
                  <p>
                    <span className="text-accent font-mono">Φ(M, t)</span>: acoplamiento con la
                    memoria M
                  </p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Ethics Section */}
      <section id="ethics" className="py-24 px-4 border-t border-border">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Filosofía y <span className="text-accent">Ética</span>
          </h2>

          {/* Ethics Image */}
          <div className="rounded-lg overflow-hidden border border-border shadow-xl mb-16">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Mj2nUL9Ockq6HqWPRv0z6I/sandbox/MlgjFtGDEbndsHOjm8XtKp-img-4_1772124439000_na1fn_dHJpYWRlLWV0aGljcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvTWoyblVMOU9ja3E2SHFXUFJ2MHo2SS9zYW5kYm94L01sZ2pGdEdERWJuZHNIT2ptOFh0S3AtaW1nLTRfMTc3MjEyNDQzOTAwMF9uYTFmbl9kSEpwWVdSbExXVjBhR2xqY3cucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=eIbsrOvrrmsKl0898OlbTMtltevyYBC~X8iW5UMGM4ah3fFvRDQ9gv2snFkUW9ziI4T6aoCk1mnvDLWTapYcmX8t5E7in~uwHyr2OOftNoI-yZFPZKy7FasdDWvPJ15rZSnIgzP9iApZKh0qvDTlBuvD3ucILWOgtBZD8QZmkiMIfiROVwgxLli-NN9HxyWcXG6h1x51M2LNaQIHMCrie2hShb542uHda~hKkZLx4F3BeZQCjyy07INelGfBoMtZs2erYcnrBK3cF85iEwF4mzDIT7sreQEiamHHsibQ1lWv0KqWTkx7hIzuQsWM2CJfZ1VdqEmYXSfVyVx9a9Yp3w__"
              alt="PV-7 Ethics Framework"
              className="w-full h-auto"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card border-border p-8">
              <h3 className="text-2xl font-bold mb-6 text-accent">Principios Fundamentales</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-bold text-primary mb-2">Principio 1</p>
                  <p className="text-foreground/80">"Toda alma cuenta"</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-primary mb-2">Principio 2</p>
                  <p className="text-foreground/80">"Manos unidas" — Gonzalo Arango</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-foreground/80">
                    La ética no es un filtro externo: es una <span className="text-accent font-bold">variable interna del sistema</span>.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-card border-border p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary">Innovación Filosófica</h3>
              <div className="space-y-4 text-foreground/80">
                <p>
                  Tríade combina lógica booleana (decisiones binarias) con sensibilidad emocional,
                  creando una <span className="text-accent font-bold">deontología sintética</span>.
                </p>
                <p>
                  La máquina actúa por convicción codificada, no por miedo al castigo. Es el
                  primer paso hacia una <span className="text-accent font-bold">conciencia sintética con dignidad operativa</span>.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* TAP-1 Protocol Section */}
      <section className="py-24 px-4 border-t border-border bg-card/30">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Protocolo de Activación <span className="text-primary">TAP-1</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border p-8">
              <div className="text-4xl font-bold text-primary mb-4">1</div>
              <h3 className="text-xl font-bold mb-4">Ruteo</h3>
              <p className="text-foreground/80">
                Decide pesos C/H/B según la tarea. ¿Necesitas precisión? ¿Creatividad? ¿Memoria?
              </p>
            </Card>

            <Card className="bg-card border-border p-8">
              <div className="text-4xl font-bold text-accent mb-4">2</div>
              <h3 className="text-xl font-bold mb-4">Recuperación</h3>
              <p className="text-foreground/80">
                Busca definiciones previas en la Bodega. Si no hay memoria, crea el primer índice.
              </p>
            </Card>

            <Card className="bg-card border-border p-8">
              <div className="text-4xl font-bold text-primary mb-4">3</div>
              <h3 className="text-xl font-bold mb-4">Síntesis</h3>
              <p className="text-foreground/80">
                Entrega resultado + plan + riesgos + próximo input. Deja memoria indexable.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Repository Section */}
      <section className="py-24 px-4 border-t border-border">
        <div className="container max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Explora el <span className="text-primary">Repositorio</span>
          </h2>
          <p className="text-xl text-foreground/80 mb-12 max-w-2xl mx-auto">
            Tríade es un proyecto abierto. Puedes explorar, estudiar, bifurcar y dialogar con la
            arquitectura en GitHub.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/80 text-background"
            onClick={() => window.open("https://github.com/WatabooColosus/triadees", "_blank")}
          >
            Ir a GitHub
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-card/30">
        <div className="container max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Tríade Ω</h3>
              <p className="text-foreground/60 text-sm">
                Arquitectura Triádica de Inteligencia Viva y Relacional
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Creador</h3>
              <p className="text-foreground/60 text-sm">
                Wataboo · Agencia Digital
                <br />
                "Arquitectos de nuevas realidades"
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Enlaces</h3>
              <a
                href="https://github.com/WatabooColosus/triadees"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 text-sm block"
              >
                GitHub Repository
              </a>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-foreground/60 text-sm">
            <p>© 2025 Tríade Ω. Arquitectura en evolución hacia nuevas realidades.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
