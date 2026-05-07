import { Plan } from '../plan/plan.model';
import { Course } from '../course/course.model';
import { Video } from '../video/video.model';

export const getSetupStatus = async () => {
  return {
    version: '1.0.0',
    isConfigured: true,
  };
};

export const seedDatabase = async () => {
  const plans = await Plan.countDocuments();
  if (plans > 0) {
    return { message: 'Datos ya existen en la base de datos', seeded: false };
  }

  const planBasico = await Plan.create({
    name: 'Básico',
    description: 'Acceso a cursos de nivel principiante.',
    price: 0,
    accessLevel: 1,
    isActive: true,
  });

  const planIntermedio = await Plan.create({
    name: 'Premium',
    description: 'Acceso a cursos de nivel principiante e intermedio.',
    price: 29.99,
    accessLevel: 2,
    isActive: true,
  });

  const planPro = await Plan.create({
    name: 'Pro',
    description: 'Acceso a todos los cursos, incluyendo nivel avanzado.',
    price: 59.99,
    accessLevel: 3,
    isActive: true,
  });

  const cursoInicial = await Course.create({
    title: 'Curso Inicial de Video',
    slug: 'curso-inicial',
    description: 'Aprende los fundamentos de la producción de video desde cero. Este curso te guiará a través de todas las etapas necesarias para crear videos profesionales.',
    shortDescription: 'Aprende los fundamentos de la producción de video desde cero.',
    objectives: [
      'Comprender los conceptos básicos de producción de video',
      'Aprender a usar herramientas de edición básicas',
      'Crear tu primer video completo',
      'Aplicar técnicas de iluminación básicas'
    ],
    syllabus: [
      'Introducción a la producción de video',
      'Equipamiento básico necesario',
      'Técnicas de grabación',
      'Edición básica',
      'Exportación y publicación'
    ],
    duration: '10 horas',
    level: 'Principiante',
    category: 'Producción',
    requiredAccessLevel: 1,
    isPublished: true,
  });

  const cursoIntermedio = await Course.create({
    title: 'Edición Avanzada',
    slug: 'edicion-avanzada',
    description: 'Técnicas profesionales de edición de video con herramientas de vanguardia. Lleva tus habilidades de edición al siguiente nivel.',
    shortDescription: 'Técnicas profesionales de edición de video.',
    objectives: [
      'Dominar herramientas de edición avanzadas',
      'Aplicar transiciones y efectos profesionales',
      'Trabajar con multicámara',
      'Color grading básico'
    ],
    syllabus: [
      'Interfaz avanzada del editor',
      'Edición de multicámara',
      'Efectos visuales',
      'Audio avanzado',
      'Exportación para diferentes plataformas'
    ],
    duration: '20 horas',
    level: 'Intermedio',
    category: 'Edición',
    requiredAccessLevel: 2,
    isPublished: true,
  });

  const cursoAvanzado = await Course.create({
    title: 'Postproducción y Efectos',
    slug: 'postproduccion-efectos',
    description: 'Efectos visuales, motion graphics y colorización profesional. Crea videos con calidad de estudio.',
    shortDescription: 'Efectos visuales y colorización profesional.',
    objectives: [
      'Crear motion graphics',
      'Aplicar VFX avanzados',
      'Masterizar color grading',
      'Trabajar con composición'
    ],
    syllabus: [
      'Introducción a los VFX',
      'Motion graphics',
      'Composición',
      'Color grading avanzado',
      'Renderizado final'
    ],
    duration: '30 horas',
    level: 'Avanzado',
    category: 'Postproducción',
    requiredAccessLevel: 3,
    isPublished: true,
  });

  await Video.create([
    {
      title: 'Bienvenida al curso',
      description: 'Introducción al curso inicial de video.',
      videoUrl: 'https://example.com/video1.mp4',
      courseId: cursoInicial._id,
      order: 1,
      duration: '5 min',
      isPreview: true,
      requiredAccessLevel: 1,
    },
    {
      title: 'Equipamiento básico',
      videoUrl: 'https://example.com/video2.mp4',
      courseId: cursoInicial._id,
      order: 2,
      duration: '15 min',
      isPreview: false,
      requiredAccessLevel: 1,
    },
    {
      title: 'Configuración de cámara',
      videoUrl: 'https://example.com/video3.mp4',
      courseId: cursoInicial._id,
      order: 3,
      duration: '20 min',
      isPreview: false,
      requiredAccessLevel: 1,
    },
  ]);

  return { 
    message: 'Base de datos poblada correctamente', 
    seeded: true,
    plans: [planBasico, planIntermedio, planPro],
    courses: [cursoInicial, cursoIntermedio, cursoAvanzado]
  };
};
