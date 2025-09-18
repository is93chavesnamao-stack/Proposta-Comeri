// Dados dos planos especiais (Comeri) - valores que o cliente vê
export const planosEspeciais = {
  "VOLKSWAGEN SANTOS": {
    estoque: 112,
    anuncios: 120,
    planos: [
      { destaques: 5, valor: 399.84 },
      { destaques: 10, valor: 496.86 },
      { destaques: 15, valor: 576.24 }
    ]
  },
  "VOLKSWAGEN PRAIA GRANDE": {
    estoque: 60,
    anuncios: 60,
    planos: [
      { destaques: 5, valor: 301.84 },
      { destaques: 10, valor: 398.86 },
      { destaques: 15, valor: 478.24 }
    ]
  },
  "VOLKSWAGEN PERUÍBE": {
    estoque: 40,
    anuncios: 40,
    planos: [
      { destaques: 3, valor: 221.41 },
      { destaques: 5, valor: 262.64 },
      { destaques: 10, valor: 359.66 }
    ]
  },
  "NISSAN SANTOS": {
    estoque: 40,
    anuncios: 40,
    planos: [
      { destaques: 3, valor: 221.41 },
      { destaques: 5, valor: 262.64 },
      { destaques: 10, valor: 359.66 }
    ]
  },
  "NISSAN PRAIA GRANDE": {
    estoque: 34,
    anuncios: 35,
    planos: [
      { destaques: 3, valor: 211.61 },
      { destaques: 5, valor: 252.84 },
      { destaques: 10, valor: 349.86 }
    ]
  },
  "NISSAN GUARUJÁ": {
    estoque: 29,
    anuncios: 30,
    planos: [
      { destaques: 3, valor: 201.81 },
      { destaques: 5, valor: 243.04 },
      { destaques: 10, valor: 340.06 }
    ]
  },
  "COMERI MOTORS GUARUJÁ": {
    estoque: 17,
    anuncios: 20,
    planos: [
      { destaques: 3, valor: 182.21 },
      { destaques: 5, valor: 223.44 },
      { destaques: 10, valor: 320.46 }
    ]
  },
  "COMERI MOTORS ITANHAEM": {
    estoque: 19,
    anuncios: 20,
    planos: [
      { destaques: 3, valor: 182.21 },
      { destaques: 5, valor: 223.44 },
      { destaques: 10, valor: 320.40 }
    ]
  },
  "COMERI SUZUKI MOTOS PERUÍBE": {
    estoque: 6,
    anuncios: 10,
    planos: [
      { destaques: 3, valor: 162.61 },
      { destaques: 5, valor: 203.84 },
      { destaques: 8, valor: 263.75 }
    ]
  },
  "COMERI SUZUKI MOTOS GUARUJÁ": {
    estoque: 10,
    anuncios: 10,
    planos: [
      { destaques: 3, valor: 162.61 },
      { destaques: 5, valor: 203.84 },
      { destaques: 8, valor: 263.75 }
    ]
  },
  "COMERI SUZUKI MOTOS SANTOS": {
    estoque: 12,
    anuncios: 15,
    planos: [
      { destaques: 3, valor: 172.41 },
      { destaques: 5, valor: 213.64 },
      { destaques: 8, valor: 273.75 }
    ]
  },
  "COMERI SUZUKI MOTOS SÃO VICENTE": {
    estoque: 13,
    anuncios: 15,
    planos: [
      { destaques: 3, valor: 172.41 },
      { destaques: 5, valor: 213.64 },
      { destaques: 8, valor: 273.75 }
    ]
  },
  "COMERI SUZUKI MOTOS PRAIA GRANDE": {
    estoque: 22,
    anuncios: 25,
    planos: [
      { destaques: 3, valor: 192.01 },
      { destaques: 5, valor: 233.24 },
      { destaques: 8, valor: 292.75 }
    ]
  }
};

// Dados dos planos normais (oficiais) - para cálculo de economia
export const planosOficiais = {
  "VOLKSWAGEN SANTOS": {
    planos: [
      { destaques: 5, valor: 816.00 },
      { destaques: 10, valor: 1014.00 },
      { destaques: 15, valor: 1176.00 }
    ]
  },
  "VOLKSWAGEN PRAIA GRANDE": {
    planos: [
      { destaques: 5, valor: 616.00 },
      { destaques: 10, valor: 814.00 },
      { destaques: 15, valor: 976.00 }
    ]
  },
  "VOLKSWAGEN PERUÍBE": {
    planos: [
      { destaques: 3, valor: 451.85 },
      { destaques: 5, valor: 536.00 },
      { destaques: 10, valor: 734.00 }
    ]
  },
  "NISSAN SANTOS": {
    planos: [
      { destaques: 3, valor: 451.85 },
      { destaques: 5, valor: 536.00 },
      { destaques: 10, valor: 734.00 }
    ]
  },
  "NISSAN PRAIA GRANDE": {
    planos: [
      { destaques: 3, valor: 431.85 },
      { destaques: 5, valor: 516.00 },
      { destaques: 10, valor: 714.00 }
    ]
  },
  "NISSAN GUARUJÁ": {
    planos: [
      { destaques: 3, valor: 411.85 },
      { destaques: 5, valor: 496.00 },
      { destaques: 10, valor: 694.00 }
    ]
  },
  "COMERI MOTORS GUARUJÁ": {
    planos: [
      { destaques: 3, valor: 371.85 },
      { destaques: 5, valor: 456.00 },
      { destaques: 10, valor: 654.00 }
    ]
  },
  "COMERI MOTORS ITANHAEM": {
    planos: [
      { destaques: 3, valor: 371.85 },
      { destaques: 5, valor: 456.00 },
      { destaques: 10, valor: 654.00 }
    ]
  },
  "COMERI SUZUKI MOTOS PERUÍBE": {
    planos: [
      { destaques: 3, valor: 331.85 },
      { destaques: 5, valor: 416.00 },
      { destaques: 8, valor: 537.50 }
    ]
  },
  "COMERI SUZUKI MOTOS GUARUJÁ": {
    planos: [
      { destaques: 3, valor: 331.85 },
      { destaques: 5, valor: 416.00 },
      { destaques: 8, valor: 537.50 }
    ]
  },
  "COMERI SUZUKI MOTOS SANTOS": {
    planos: [
      { destaques: 3, valor: 351.85 },
      { destaques: 5, valor: 436.00 },
      { destaques: 8, valor: 557.50 }
    ]
  },
  "COMERI SUZUKI MOTOS SÃO VICENTE": {
    planos: [
      { destaques: 3, valor: 351.85 },
      { destaques: 5, valor: 436.00 },
      { destaques: 8, valor: 557.50 }
    ]
  },
  "COMERI SUZUKI MOTOS PRAIA GRANDE": {
    planos: [
      { destaques: 3, valor: 391.85 },
      { destaques: 5, valor: 476.00 },
      { destaques: 8, valor: 597.50 }
    ]
  }
};

