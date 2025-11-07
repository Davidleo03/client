const productos = [
  {
    id: 1,
    nombre: "Arroz Blanco",
    categoria: "Granos",
    precio_bs: 850,
    stock: 120,
    unidad_medida: "kg",
    proveedor: "Distribuidora Alimentos S.A.",
    fecha_vencimiento: "2024-12-15",
    min_stock: 20
  },
  {
    id: 2,
    nombre: "Harina de Maíz",
    categoria: "Harinas",
    precio_bs: 720,
    stock: 80,
    unidad_medida: "kg",
    proveedor: "Molinos Nacionales",
    fecha_vencimiento: "2024-10-30",
    min_stock: 15
  },
  {
    id: 3,
    nombre: "Aceite Vegetal",
    categoria: "Aceites",
    precio_bs: 4500,
    stock: 45,
    unidad_medida: "litro",
    proveedor: "Aceitera del Sur",
    fecha_vencimiento: "2025-03-20",
    min_stock: 10
  },
  {
    id: 4,
    nombre: "Azúcar Refinada",
    categoria: "Endulzantes",
    precio_bs: 950,
    stock: 95,
    unidad_medida: "kg",
    proveedor: "Central Azucarero",
    fecha_vencimiento: "2025-06-10",
    min_stock: 25
  },
  {
    id: 5,
    nombre: "Leche en Polvo",
    categoria: "Lácteos",
    precio_bs: 3800,
    stock: 35,
    unidad_medida: "kg",
    proveedor: "Lácteos Premium",
    fecha_vencimiento: "2024-11-25",
    min_stock: 8
  },
  {
    id: 6,
    nombre: "Caraotas Negras",
    categoria: "Granos",
    precio_bs: 1200,
    stock: 60,
    unidad_medida: "kg",
    proveedor: "Distribuidora Alimentos S.A.",
    fecha_vencimiento: "2025-01-15",
    min_stock: 12
  },
  {
    id: 7,
    nombre: "Pasta Espagueti",
    categoria: "Pastas",
    precio_bs: 680,
    stock: 150,
    unidad_medida: "paquete",
    proveedor: "Pastas La Italiana",
    fecha_vencimiento: "2025-02-28",
    min_stock: 30
  },
  {
    id: 8,
    nombre: "Atún en Lata",
    categoria: "Enlatados",
    precio_bs: 2800,
    stock: 75,
    unidad_medida: "lata",
    proveedor: "Conservas Marinas",
    fecha_vencimiento: "2025-04-15",
    min_stock: 20
  },
  {
    id: 9,
    nombre: "Sal Refinada",
    categoria: "Condimentos",
    precio_bs: 450,
    stock: 200,
    unidad_medida: "kg",
    proveedor: "Salinas del Caribe",
    fecha_vencimiento: "2026-01-01",
    min_stock: 40
  },
  {
    id: 10,
    nombre: "Café Molido",
    categoria: "Bebidas",
    precio_bs: 5200,
    stock: 25,
    unidad_medida: "kg",
    proveedor: "Café Andino",
    fecha_vencimiento: "2024-12-30",
    min_stock: 5
  },
  {
    id: 11,
    nombre: "Harina de Trigo",
    categoria: "Harinas",
    precio_bs: 890,
    stock: 70,
    unidad_medida: "kg",
    proveedor: "Molinos Nacionales",
    fecha_vencimiento: "2024-11-20",
    min_stock: 15
  },
  {
    id: 12,
    nombre: "Sardinas en Lata",
    categoria: "Enlatados",
    precio_bs: 2200,
    stock: 55,
    unidad_medida: "lata",
    proveedor: "Conservas Marinas",
    fecha_vencimiento: "2025-03-10",
    min_stock: 15
  },
  {
    id: 13,
    nombre: "Mantequilla",
    categoria: "Lácteos",
    precio_bs: 3200,
    stock: 40,
    unidad_medida: "barra",
    proveedor: "Lácteos Premium",
    fecha_vencimiento: "2024-10-15",
    min_stock: 10
  },
  {
    id: 14,
    nombre: "Jabón de Baño",
    categoria: "Aseo Personal",
    precio_bs: 1500,
    stock: 90,
    unidad_medida: "unidad",
    proveedor: "Higiene Total",
    fecha_vencimiento: "2026-05-20",
    min_stock: 25
  },
  {
    id: 15,
    nombre: "Detergente Líquido",
    categoria: "Limpieza",
    precio_bs: 4100,
    stock: 30,
    unidad_medida: "litro",
    proveedor: "Limpieza Express",
    fecha_vencimiento: "2025-08-15",
    min_stock: 8
  },
  {
    id: 16,
    nombre: "Papel Higiénico",
    categoria: "Aseo Personal",
    precio_bs: 1800,
    stock: 120,
    unidad_medida: "rollo",
    proveedor: "Higiene Total",
    fecha_vencimiento: "2026-12-01",
    min_stock: 35
  },
  {
    id: 17,
    nombre: "Lentejas",
    categoria: "Granos",
    precio_bs: 1100,
    stock: 45,
    unidad_medida: "kg",
    proveedor: "Distribuidora Alimentos S.A.",
    fecha_vencimiento: "2025-01-30",
    min_stock: 10
  },
  {
    id: 18,
    nombre: "Avena en Hojuelas",
    categoria: "Cereales",
    precio_bs: 950,
    stock: 35,
    unidad_medida: "kg",
    proveedor: "Cereales Naturales",
    fecha_vencimiento: "2024-12-20",
    min_stock: 8
  },
  {
    id: 19,
    nombre: "Margarina",
    categoria: "Lácteos",
    precio_bs: 2700,
    stock: 50,
    unidad_medida: "barra",
    proveedor: "Lácteos Premium",
    fecha_vencimiento: "2024-11-10",
    min_stock: 12
  },
  {
    id: 20,
    nombre: "Galletas Dulces",
    categoria: "Dulcería",
    precio_bs: 1200,
    stock: 85,
    unidad_medida: "paquete",
    proveedor: "Dulces y Más",
    fecha_vencimiento: "2024-10-25",
    min_stock: 20
  }
];

export default productos;