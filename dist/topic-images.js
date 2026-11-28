// Imagens dos oito tópicos, na mesma ordem dos cartões.
const topicImages = {
  "hinduismo": [
    {
      "src": "images/hinduismo-texto.jpg",
      "caption": "Manuscrito da Bhagavad Gita, copiado por volta de 1800",
      "credit": "Ms Sarah Welch",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:1800_CE_manuscript_copy,_2nd_century_BCE_Bhagavad_Gita,_Schoyen_Collection_Norway.jpg"
    },
    {
      "src": "images/hinduismo.jpg",
      "alt": "Arquitetura de um templo hindu",
      "caption": "Arquitetura de um templo hindu",
      "credit": "Krishnakant ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:A_hindu_temple.jpg"
    },
    {
      "src": "images/hinduismo-arte.jpg",
      "caption": "Esculturas do Templo do Sol de Konark, Índia",
      "credit": "Joydeep",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:13th_Century_sculptures_at_Konark_Sun_Temple_Puri_district,_Odisha,_India.jpg"
    },
    {
      "src": "images/hinduismo-festa.jpg",
      "caption": "Lamparinas e objetos para o Diwali",
      "credit": "Rrthakur22",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Diwali_lamps_and_toys.jpg"
    },
    {
      "src": "images/hinduismo-texto.jpg",
      "caption": "Manuscrito da Bhagavad Gita, copiado por volta de 1800",
      "credit": "Ms Sarah Welch",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:1800_CE_manuscript_copy,_2nd_century_BCE_Bhagavad_Gita,_Schoyen_Collection_Norway.jpg"
    },
    {
      "src": "images/hinduismo-arte.jpg",
      "caption": "Esculturas do Templo do Sol de Konark, Índia",
      "credit": "Joydeep",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:13th_Century_sculptures_at_Konark_Sun_Temple_Puri_district,_Odisha,_India.jpg"
    },
    {
      "src": "images/hinduismo-festa.jpg",
      "caption": "Lamparinas e objetos para o Diwali",
      "credit": "Rrthakur22",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Diwali_lamps_and_toys.jpg"
    },
    {
      "src": "images/hinduismo.jpg",
      "alt": "Arquitetura de um templo hindu",
      "caption": "Arquitetura de um templo hindu",
      "credit": "Krishnakant ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:A_hindu_temple.jpg"
    }
  ],
  "cristianismo": [
    {
      "src": "images/cristianismo-texto.jpg",
      "caption": "Bíblia de Gutenberg na Biblioteca Pública de Nova York",
      "credit": "Joshua Keller",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_New_York_Public_Library,_USA._Pic_01.jpg"
    },
    {
      "src": "images/cristianismo.jpg",
      "alt": "Vitral da Catedral de Greifswald, Alemanha",
      "caption": "Vitral da Catedral de Greifswald, Alemanha",
      "credit": "Concord",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Greifswald_Dom_Reformation_window_Luther_rose.JPG"
    },
    {
      "src": "images/cristianismo-arte.jpg",
      "caption": "Cruz na Canyon Ridge Christian Church",
      "credit": "Noah Wulf",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Canyon_Christian_Ridge_Church_Cross.jpg"
    },
    {
      "src": "images/cristianismo-festa.jpg",
      "caption": "Procissão da Sexta-feira Santa em Santa Ana, Guanajuato",
      "credit": "Tomascastelazo",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Procession_during_Easter_Friday_in_Santa_Ana_Guanajuato.jpg"
    },
    {
      "src": "images/cristianismo-texto.jpg",
      "caption": "Bíblia de Gutenberg na Biblioteca Pública de Nova York",
      "credit": "Joshua Keller",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_New_York_Public_Library,_USA._Pic_01.jpg"
    },
    {
      "src": "images/cristianismo-arte.jpg",
      "caption": "Cruz na Canyon Ridge Christian Church",
      "credit": "Noah Wulf",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Canyon_Christian_Ridge_Church_Cross.jpg"
    },
    {
      "src": "images/cristianismo-festa.jpg",
      "caption": "Procissão da Sexta-feira Santa em Santa Ana, Guanajuato",
      "credit": "Tomascastelazo",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Procession_during_Easter_Friday_in_Santa_Ana_Guanajuato.jpg"
    },
    {
      "src": "images/cristianismo.jpg",
      "alt": "Vitral da Catedral de Greifswald, Alemanha",
      "caption": "Vitral da Catedral de Greifswald, Alemanha",
      "credit": "Concord",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Greifswald_Dom_Reformation_window_Luther_rose.JPG"
    }
  ],
  "islamismo": [
    {
      "src": "images/islamismo-texto.jpg",
      "caption": "Fragmentos do Alcorão preservados em Birmingham",
      "credit": "AnonymousUnknown author",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Birmingham_Quran_manuscript_full.jpg"
    },
    {
      "src": "images/islamismo.jpg",
      "alt": "Mesquita Madni Jamia Masjid",
      "caption": "Mesquita Madni Jamia Masjid",
      "credit": "Tim Green from Bradford",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Madni_Jamia_Masjid_Mosque_(22750993514).jpg"
    },
    {
      "src": "images/islamismo-arte.png",
      "caption": "O nome Sulaiman em caligrafia árabe",
      "credit": "عبدالعزيز علي",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Sulaiman_in_Islamic_calligraphy_(2).png"
    },
    {
      "src": "images/islamismo-festa.jpg",
      "caption": "Oração de Eid na Mesquita de Lakemba, Austrália",
      "credit": "Dnalyensid",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Eid_Prayer_at_Lakemba_Mosque.jpg"
    },
    {
      "src": "images/islamismo-texto.jpg",
      "caption": "Fragmentos do Alcorão preservados em Birmingham",
      "credit": "AnonymousUnknown author",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Birmingham_Quran_manuscript_full.jpg"
    },
    {
      "src": "images/islamismo-arte.png",
      "caption": "O nome Sulaiman em caligrafia árabe",
      "credit": "عبدالعزيز علي",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Sulaiman_in_Islamic_calligraphy_(2).png"
    },
    {
      "src": "images/islamismo-festa.jpg",
      "caption": "Oração de Eid na Mesquita de Lakemba, Austrália",
      "credit": "Dnalyensid",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Eid_Prayer_at_Lakemba_Mosque.jpg"
    },
    {
      "src": "images/islamismo.jpg",
      "alt": "Mesquita Madni Jamia Masjid",
      "caption": "Mesquita Madni Jamia Masjid",
      "credit": "Tim Green from Bradford",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Madni_Jamia_Masjid_Mosque_(22750993514).jpg"
    }
  ],
  "judaismo": [
    {
      "src": "images/judaismo-texto.jpg",
      "caption": "Escrita de um rolo da Torá",
      "credit": "Liran1977",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Torah_scroll_writing.jpg"
    },
    {
      "src": "images/judaismo.jpg",
      "alt": "Sinagoga Tempel, Cracóvia, Polônia",
      "caption": "Sinagoga Tempel, Cracóvia, Polônia",
      "credit": "Steven1991",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_the_Tempel_Synagogue_of_Krak%C3%B3w_in_June_2024.jpg"
    },
    {
      "src": "images/judaismo-arte.jpg",
      "caption": "Menorá de sete braços, obra de Batia Lichansky",
      "credit": "Dr. Avishai  Teicher",
      "license": "CC BY 2.5",
      "source": "https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_30181_Seven_branches_menorah_by_Batia_Lychansky.JPG"
    },
    {
      "src": "images/judaismo-festa.jpg",
      "caption": "Prato de sêder, vinho e matzot para Pessach",
      "credit": "Mikael Häggström",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Passover_Seder_plate_with_wine_and_matzot.jpg"
    },
    {
      "src": "images/judaismo-texto.jpg",
      "caption": "Escrita de um rolo da Torá",
      "credit": "Liran1977",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Torah_scroll_writing.jpg"
    },
    {
      "src": "images/judaismo-arte.jpg",
      "caption": "Menorá de sete braços, obra de Batia Lichansky",
      "credit": "Dr. Avishai  Teicher",
      "license": "CC BY 2.5",
      "source": "https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_30181_Seven_branches_menorah_by_Batia_Lychansky.JPG"
    },
    {
      "src": "images/judaismo-festa.jpg",
      "caption": "Prato de sêder, vinho e matzot para Pessach",
      "credit": "Mikael Häggström",
      "license": "CC0",
      "source": "https://commons.wikimedia.org/wiki/File:Passover_Seder_plate_with_wine_and_matzot.jpg"
    },
    {
      "src": "images/judaismo.jpg",
      "alt": "Sinagoga Tempel, Cracóvia, Polônia",
      "caption": "Sinagoga Tempel, Cracóvia, Polônia",
      "credit": "Steven1991",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_the_Tempel_Synagogue_of_Krak%C3%B3w_in_June_2024.jpg"
    }
  ],
  "budismo": [
    {
      "src": "images/budismo-texto.png",
      "caption": "Manuscrito budista Kammavāca em folhas de palmeira, Laos",
      "credit": "The British Library (Jana Igunma, curator)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Kammav%C4%81ca_palm_leaf_manuscript_from_Laos.png"
    },
    {
      "src": "images/budismo.jpg",
      "alt": "Templo budista em Worli, Mumbai, Índia",
      "caption": "Templo budista em Worli, Mumbai, Índia",
      "credit": "Magiceye",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Buddhist_temple.jpg"
    },
    {
      "src": "images/budismo-arte.jpg",
      "caption": "Roda do Dharma — uma representação dos ensinamentos",
      "credit": "Chris Falter",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Dharmachakra.jpg"
    },
    {
      "src": "images/budismo-festa.jpg",
      "caption": "Celebração de Vesak na Indonésia",
      "credit": "Albert Ivan Damanik",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Indonesia_Buddhists_Vesak_Day.jpg"
    },
    {
      "src": "images/budismo-texto.png",
      "caption": "Manuscrito budista Kammavāca em folhas de palmeira, Laos",
      "credit": "The British Library (Jana Igunma, curator)",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Kammav%C4%81ca_palm_leaf_manuscript_from_Laos.png"
    },
    {
      "src": "images/budismo-arte.jpg",
      "caption": "Roda do Dharma — uma representação dos ensinamentos",
      "credit": "Chris Falter",
      "license": "CC BY-SA 3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Dharmachakra.jpg"
    },
    {
      "src": "images/budismo-festa.jpg",
      "caption": "Celebração de Vesak na Indonésia",
      "credit": "Albert Ivan Damanik",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Indonesia_Buddhists_Vesak_Day.jpg"
    },
    {
      "src": "images/budismo.jpg",
      "alt": "Templo budista em Worli, Mumbai, Índia",
      "caption": "Templo budista em Worli, Mumbai, Índia",
      "credit": "Magiceye",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Buddhist_temple.jpg"
    }
  ],
  "umbanda": [
    {
      "src": "images/umbanda-texto.jpg",
      "caption": "Imagens religiosas na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "credit": "Agência Brasil Fotografias",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Umbanda_%C3%A9_declarada_patrim%C3%B4nio_imaterial_do_Rio_de_Janeiro_(30232204273).jpg"
    },
    {
      "src": "images/umbanda.jpg",
      "alt": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "caption": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "credit": "Tânia Rêgo / Agência Brasil",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Umbanda_%C3%A9_declarada_patrim%C3%B4nio_imaterial_do_Rio_de_Janeiro_(30232204023).jpg"
    },
    {
      "src": "images/umbanda-arte.jpg",
      "caption": "Maracás no Centro Espírita Nossa Senhora da Guia",
      "credit": "Edmur",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Marac%C3%A1s,_Centro_Esp%C3%ADrita_Nossa_Senhora_da_Guia_(23).jpg"
    },
    {
      "src": "images/umbanda-festa.jpg",
      "caption": "Sessão de Umbanda em festa da União Espiritista de Umbanda do Brasil",
      "credit": "Junius",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Sess%C3%A3o_de_umbanda.jpg"
    },
    {
      "src": "images/umbanda-texto.jpg",
      "caption": "Imagens religiosas na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "credit": "Agência Brasil Fotografias",
      "license": "CC BY 2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Umbanda_%C3%A9_declarada_patrim%C3%B4nio_imaterial_do_Rio_de_Janeiro_(30232204273).jpg"
    },
    {
      "src": "images/umbanda-arte.jpg",
      "caption": "Maracás no Centro Espírita Nossa Senhora da Guia",
      "credit": "Edmur",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Marac%C3%A1s,_Centro_Esp%C3%ADrita_Nossa_Senhora_da_Guia_(23).jpg"
    },
    {
      "src": "images/umbanda-festa.jpg",
      "caption": "Sessão de Umbanda em festa da União Espiritista de Umbanda do Brasil",
      "credit": "Junius",
      "license": "Public domain",
      "source": "https://commons.wikimedia.org/wiki/File:Sess%C3%A3o_de_umbanda.jpg"
    },
    {
      "src": "images/umbanda.jpg",
      "alt": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "caption": "Imagem religiosa na Tenda Espírita Vovó Maria Conga de Aruanda, Rio de Janeiro",
      "credit": "Tânia Rêgo / Agência Brasil",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Umbanda_%C3%A9_declarada_patrim%C3%B4nio_imaterial_do_Rio_de_Janeiro_(30232204023).jpg"
    }
  ],
  "candomble": [
    {
      "src": "images/candomble-texto.jpg",
      "caption": "Terreiro da Casa Branca, Salvador, Bahia",
      "credit": "Paul R. Burley",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Il%C3%AA_Ax%C3%A9_Iy%C3%A1_Nass%C3%B4_Ok%C3%A1_Casa_Branca_Salvador_2017-105.jpg"
    },
    {
      "src": "images/candomble.jpg",
      "alt": "Terreiro do Gantois, Salvador, Bahia",
      "caption": "Terreiro do Gantois, Salvador, Bahia",
      "credit": "Paul R. Burley",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Il%C3%AA_Ax%C3%A9_Iy%C3%A1_Omin_Iyamass%C3%AA_Terreiro_do_Gantois_Salvador_2017-13226.jpg"
    },
    {
      "src": "images/candomble.jpg",
      "alt": "Terreiro do Gantois, Salvador, Bahia",
      "caption": "Terreiro do Gantois, Salvador, Bahia",
      "credit": "Paul R. Burley",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Il%C3%AA_Ax%C3%A9_Iy%C3%A1_Omin_Iyamass%C3%AA_Terreiro_do_Gantois_Salvador_2017-13226.jpg"
    },
    {
      "src": "images/candomble-festa.jpg",
      "caption": "Presente do Bembé do Mercado, Santo Amaro, Bahia",
      "credit": "Secretaria de Cultura e Turismo de Santo Amaro-Ba",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Presente_do_Bemb%C3%A9_do_Mercado.jpg"
    },
    {
      "src": "images/candomble-texto.jpg",
      "caption": "Terreiro da Casa Branca, Salvador, Bahia",
      "credit": "Paul R. Burley",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Il%C3%AA_Ax%C3%A9_Iy%C3%A1_Nass%C3%B4_Ok%C3%A1_Casa_Branca_Salvador_2017-105.jpg"
    },
    {
      "src": "images/candomble-festa.jpg",
      "caption": "Presente do Bembé do Mercado, Santo Amaro, Bahia",
      "credit": "Secretaria de Cultura e Turismo de Santo Amaro-Ba",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Presente_do_Bemb%C3%A9_do_Mercado.jpg"
    },
    {
      "src": "images/candomble-festa.jpg",
      "caption": "Presente do Bembé do Mercado, Santo Amaro, Bahia",
      "credit": "Secretaria de Cultura e Turismo de Santo Amaro-Ba",
      "license": "CC BY-SA 4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Presente_do_Bemb%C3%A9_do_Mercado.jpg"
    },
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
};
