// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)"
    header.style.backdropFilter = "blur(10px)"
  } else {
    header.style.background = "#fff"
    header.style.backdropFilter = "none"
  }
})

// Botão "Abrir uma conta" - ação
document.querySelector(".btn-primary").addEventListener("click", () => {
  alert("Redirecionando para abertura de conta...")
  // Aqui você pode adicionar a lógica para redirecionar para a página de cadastro
})

// Animação dos cartões
window.addEventListener("load", () => {
  const cards = document.querySelectorAll(".card")
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = "0"
      card.style.transform += " translateY(20px)"
      card.style.transition = "all 0.6s ease"

      setTimeout(() => {
        card.style.opacity = "1"
        card.style.transform = card.style.transform.replace("translateY(20px)", "translateY(0)")
      }, 100)
    }, index * 200)
  })
})

// Animação de entrada dos elementos
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observar elementos para animação
document.querySelectorAll(".benefit-card").forEach((card) => {
  card.style.opacity = "0"
  card.style.transform = "translateY(30px)"
  card.style.transition = "all 0.6s ease"
  observer.observe(card)
})
