// EDITE AQUI: vídeos e imagens de cada religião. Veja GUIA-MIDIAS.txt.
const atlasMedia = {
  "hinduismo": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=QwH29qbERLg",
        "title": "Simples introdução ao Hinduísmo",
        "description": "Giridhari Das apresenta uma introdução pela perspectiva de um praticante. Um primeiro contato com uma tradição diversa."
      }
    ],
    "images": [
      {
        "src": "images/hinduismo.jpg",
        "alt": "Arquitetura de um templo hindu",
        "caption": "Arquitetura de um templo hindu",
        "credit": "Krishnakant ",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:A_hindu_temple.jpg"
      }
    ]
  },
  "cristianismo": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=9cX5rF55-5g",
        "title": "Cristianismo: história e ideias centrais",
        "description": "Leandro Karnal apresenta Jesus, as ideias centrais e as principais subdivisões do Cristianismo em uma abordagem histórica."
      }
    ],
    "images": [
      {
        "src": "images/cristianismo.jpg",
        "alt": "Vitral da Catedral de Greifswald, Alemanha",
        "caption": "Vitral da Catedral de Greifswald, Alemanha",
        "credit": "Concord",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Greifswald_Dom_Reformation_window_Luther_rose.JPG"
      }
    ]
  },
  "islamismo": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=djYCP94RDwE",
        "title": "Como funciona o Islamismo?",
        "description": "O canal Plano Piloto apresenta a origem do Islã, o Alcorão e os cinco pilares, além de distinguir termos frequentemente confundidos."
      }
    ],
    "images": [
      {
        "src": "images/islamismo.jpg",
        "alt": "Mesquita Madni Jamia Masjid",
        "caption": "Mesquita Madni Jamia Masjid",
        "credit": "Tim Green from Bradford",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Madni_Jamia_Masjid_Mosque_(22750993514).jpg"
      }
    ]
  },
  "judaismo": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=wBB1OhBK_-c",
        "title": "Judaísmo: uma introdução com Leandro Karnal",
        "description": "Uma apresentação histórica da tradição judaica, com perguntas sobre religião, cultura e identidade."
      }
    ],
    "images": [
      {
        "src": "images/judaismo.jpg",
        "alt": "Sinagoga Tempel, Cracóvia, Polônia",
        "caption": "Sinagoga Tempel, Cracóvia, Polônia",
        "credit": "Steven1991",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_the_Tempel_Synagogue_of_Krak%C3%B3w_in_June_2024.jpg"
      }
    ]
  },
  "budismo": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=U6aujS2BqrA",
        "title": "O que é Zen Budismo?",
        "description": "Monja Coen apresenta o Zen, uma das vertentes do Budismo, em vídeo do NAMU. Uma introdução à sua origem e à prática meditativa."
      }
    ],
    "images": [
      {
        "src": "images/budismo.jpg",
        "alt": "Templo budista em Worli, Mumbai, Índia",
        "caption": "Templo budista em Worli, Mumbai, Índia",
        "credit": "Magiceye",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Buddhist_temple.jpg"
      }
    ]
  },
  "umbanda": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=nwZ9wYxcsM0",
        "title": "Umbanda: introdução e história",
        "description": "O canal Conhecimentos da Humanidade apresenta a formação da Umbanda. Um ponto de partida para conhecer essa tradição brasileira."
      }
    ],
    "images": [
      {
        "src": "images/umbanda.jpg",
        "alt": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
        "caption": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
        "credit": "Tânia Rêgo / Agência Brasil",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Umbanda_%C3%A9_declarada_patrim%C3%B4nio_imaterial_do_Rio_de_Janeiro_(30232204023).jpg"
      }
    ]
  },
  "candomble": {
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=QkMwvxLKdJE",
        "title": "O que é e como surgiu o Candomblé no Brasil?",
        "description": "O canal Candomblé: Pra falar de fé aborda a formação da religião no Brasil e suas relações com os cultos africanos."
      }
    ],
    "images": [
      {
        "src": "images/candomble.jpg",
        "alt": "Terreiro do Gantois, Salvador, Bahia",
        "caption": "Terreiro do Gantois, Salvador, Bahia",
        "credit": "Paul R. Burley",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Il%C3%AA_Ax%C3%A9_Iy%C3%A1_Omin_Iyamass%C3%AA_Terreiro_do_Gantois_Salvador_2017-13226.jpg"
      }
    ]
  }
};
