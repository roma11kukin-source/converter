// Данные и логика для конвертации единиц измерения
// Английская (имперская) система <-> Метрическая система

export type UnitSystem = "imperial" | "metric";

export type Unit = {
  id: string;
  name: string; // Полное название на русском
  short: string; // Короткое обозначение
  system: UnitSystem;
  // Множитель относительно базовой единицы категории (для линейных величин)
  toBase?: number;
};

export type Category = {
  id: string;
  name: string; // Название категории на русском
  icon: string; // Имя иконки Lucide
  accent: string; // Акцентный цвет для категории (Tailwind-классы)
  units: Unit[];
  // Специальная функция для нелинейных величин (температура)
  convert?: (value: number, from: string, to: string) => number;
};

// Базовые единицы:
// Длина — метр, Масса — килограмм, Объём — литр, Скорость — м/с, Площадь — м²
export const categories: Category[] = [
  {
    id: "length",
    name: "Длина",
    icon: "Ruler",
    accent: "emerald",
    units: [
      { id: "in", name: "Дюйм", short: "дюйм", system: "imperial", toBase: 0.0254 },
      { id: "ft", name: "Фут", short: "фут", system: "imperial", toBase: 0.3048 },
      { id: "yd", name: "Ярд", short: "ярд", system: "imperial", toBase: 0.9144 },
      { id: "mi", name: "Миля", short: "миля", system: "imperial", toBase: 1609.344 },
      { id: "nmi", name: "Морская миля", short: "мор. миля", system: "imperial", toBase: 1852 },
      { id: "cm", name: "Сантиметр", short: "см", system: "metric", toBase: 0.01 },
      { id: "m", name: "Метр", short: "м", system: "metric", toBase: 1 },
      { id: "km", name: "Километр", short: "км", system: "metric", toBase: 1000 },
    ],
  },
  {
    id: "mass",
    name: "Масса",
    icon: "Scale",
    accent: "amber",
    units: [
      { id: "oz", name: "Унция", short: "унция", system: "imperial", toBase: 0.0283495 },
      { id: "lb", name: "Фунт", short: "фунт", system: "imperial", toBase: 0.453592 },
      { id: "st", name: "Стоун", short: "стоун", system: "imperial", toBase: 6.35029 },
      { id: "g", name: "Грамм", short: "г", system: "metric", toBase: 0.001 },
      { id: "kg", name: "Килограмм", short: "кг", system: "metric", toBase: 1 },
      { id: "t", name: "Тонна", short: "т", system: "metric", toBase: 1000 },
    ],
  },
  {
    id: "temperature",
    name: "Температура",
    icon: "Thermometer",
    accent: "rose",
    // Температура — нелинейная, нужна отдельная функция
    convert: (value: number, from: string, to: string) => {
      // Сначала приводим к Цельсию
      let celsius: number;
      switch (from) {
        case "c":
          celsius = value;
          break;
        case "f":
          celsius = (value - 32) * (5 / 9);
          break;
        case "k":
          celsius = value - 273.15;
          break;
        default:
          celsius = value;
      }
      // Потом из Цельсия в целевую
      switch (to) {
        case "c":
          return celsius;
        case "f":
          return celsius * (9 / 5) + 32;
        case "k":
          return celsius + 273.15;
        default:
          return celsius;
      }
    },
    units: [
      { id: "f", name: "Фаренгейт", short: "°F", system: "imperial" },
      { id: "c", name: "Цельсий", short: "°C", system: "metric" },
      { id: "k", name: "Кельвин", short: "K", system: "metric" },
    ],
  },
  {
    id: "speed",
    name: "Скорость",
    icon: "Gauge",
    accent: "cyan",
    units: [
      { id: "mph", name: "Мили в час", short: "mph", system: "imperial", toBase: 0.44704 },
      { id: "fps", name: "Футы в секунду", short: "фут/с", system: "imperial", toBase: 0.3048 },
      { id: "kn", name: "Узел", short: "узел", system: "imperial", toBase: 0.514444 },
      { id: "ms", name: "Метры в секунду", short: "м/с", system: "metric", toBase: 1 },
      { id: "kmh", name: "Километры в час", short: "км/ч", system: "metric", toBase: 0.277778 },
    ],
  },
  {
    id: "volume",
    name: "Объём",
    icon: "FlaskConical",
    accent: "violet",
    units: [
      { id: "floz", name: "Жидкая унция", short: "ж. унция", system: "imperial", toBase: 0.0295735 },
      { id: "cup", name: "Чашка", short: "чашка", system: "imperial", toBase: 0.236588 },
      { id: "pt", name: "Пинта", short: "пинта", system: "imperial", toBase: 0.473176 },
      { id: "qt", name: "Кварта", short: "кварта", system: "imperial", toBase: 0.946353 },
      { id: "gal", name: "Галлон", short: "галлон", system: "imperial", toBase: 3.78541 },
      { id: "ml", name: "Миллилитр", short: "мл", system: "metric", toBase: 0.001 },
      { id: "l", name: "Литр", short: "л", system: "metric", toBase: 1 },
    ],
  },
  {
    id: "area",
    name: "Площадь",
    icon: "Square",
    accent: "orange",
    units: [
      { id: "sqin", name: "Кв. дюйм", short: "дюйм²", system: "imperial", toBase: 0.00064516 },
      { id: "sqft", name: "Кв. фут", short: "фут²", system: "imperial", toBase: 0.092903 },
      { id: "sqyd", name: "Кв. ярд", short: "ярд²", system: "imperial", toBase: 0.836127 },
      { id: "acre", name: "Акр", short: "акр", system: "imperial", toBase: 4046.86 },
      { id: "sqmi", name: "Кв. миля", short: "миля²", system: "imperial", toBase: 2589988.11 },
      { id: "sqm", name: "Кв. метр", short: "м²", system: "metric", toBase: 1 },
      { id: "ha", name: "Гектар", short: "га", system: "metric", toBase: 10000 },
      { id: "sqkm", name: "Кв. километр", short: "км²", system: "metric", toBase: 1000000 },
    ],
  },
];

// Главная функция конвертации
export function convertValue(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  category: Category
): number {
  if (isNaN(value)) return NaN;

  // Для температуры используем специальную функцию
  if (category.convert) {
    return category.convert(value, fromUnitId, toUnitId);
  }

  // Для линейных величин
  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  const toUnit = category.units.find((u) => u.id === toUnitId);
  if (!fromUnit || !toUnit || fromUnit.toBase === undefined || toUnit.toBase === undefined) {
    return NaN;
  }

  return (value * fromUnit.toBase) / toUnit.toBase;
}

// Форматирование результата: убираем лишние нули, ограничиваем знаки после запятой
export function formatResult(value: number): string {
  if (isNaN(value)) return "";
  if (!isFinite(value)) return "∞";

  const abs = Math.abs(value);
  // Очень большие или очень маленькие числа — в экспоненциальной форме
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) {
    return value.toExponential(4);
  }

  // Округляем до 6 значащих цифр, убираем лишние нули
  const rounded = parseFloat(value.toPrecision(8));
  return rounded.toString();
}
