"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import {
  Ruler,
  Scale,
  Thermometer,
  Gauge,
  FlaskConical,
  Square,
  ArrowLeftRight,
  Info,
  Sun,
  Moon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  categories,
  convertValue,
  formatResult,
  type Category,
} from "@/lib/units";

// Соответствие имени иконки из данных категории и компонента
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Ruler,
  Scale,
  Thermometer,
  Gauge,
  FlaskConical,
  Square,
};

// Соответствие акцентного цвета и Tailwind-классов
const accentMap: Record<
  string,
  {
    text: string;
    bg: string;
    border: string;
    glow: string;
    ring: string;
    gradient: string;
  }
> = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]",
    ring: "focus-visible:ring-emerald-500/40",
    gradient: "from-emerald-500/20 to-emerald-500/0",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)]",
    ring: "focus-visible:ring-amber-500/40",
    gradient: "from-amber-500/20 to-amber-500/0",
  },
  rose: {
    text: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(244,63,94,0.3)]",
    ring: "focus-visible:ring-rose-500/40",
    gradient: "from-rose-500/20 to-rose-500/0",
  },
  cyan: {
    text: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)]",
    ring: "focus-visible:ring-cyan-500/40",
    gradient: "from-cyan-500/20 to-cyan-500/0",
  },
  violet: {
    text: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(139,92,246,0.3)]",
    ring: "focus-visible:ring-violet-500/40",
    gradient: "from-violet-500/20 to-violet-500/0",
  },
  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    glow: "shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)]",
    ring: "focus-visible:ring-orange-500/40",
    gradient: "from-orange-500/20 to-orange-500/0",
  },
};

export default function Home() {
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [inputValue, setInputValue] = useState("1");

  // Тема сайта: тёмная или светлая. Выбор запоминается в браузере
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // При открытии восстанавливаем сохранённую тему
  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  // Применяем тему к странице и запоминаем выбор
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  // Текущая категория
  const category: Category = useMemo(
    () => categories.find((c) => c.id === categoryId) ?? categories[0],
    [categoryId]
  );

  // По умолчанию: из имперской в метрическую
  const [fromUnitId, setFromUnitId] = useState(category.units[0].id);
  const [toUnitId, setToUnitId] = useState(
    category.units.find((u) => u.system === "metric")?.id ?? category.units[1].id
  );

  // Акцентный цвет для текущей категории
  const accent = accentMap[category.accent];
  const Icon = iconMap[category.icon];

  // Меняем единицы при смене категории
  const handleCategoryChange = (newCategoryId: string) => {
    const newCategory =
      categories.find((c) => c.id === newCategoryId) ?? categories[0];
    setCategoryId(newCategoryId);
    setFromUnitId(newCategory.units[0].id);
    setToUnitId(
      newCategory.units.find((u) => u.system === "metric")?.id ??
        newCategory.units[1].id
    );
  };

  // Вычисляем результат
  const result = useMemo(() => {
    const num = parseFloat(inputValue.replace(",", "."));
    if (isNaN(num)) return "";
    const converted = convertValue(num, fromUnitId, toUnitId, category);
    return formatResult(converted);
  }, [inputValue, fromUnitId, toUnitId, category]);

  // Меняем местами единицы
  const handleSwap = useCallback(() => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  }, [fromUnitId, toUnitId]);

  // Группировка единиц по системе для выпадающего списка
  const groupedUnits = useMemo(() => {
    const imperial = category.units.filter((u) => u.system === "imperial");
    const metric = category.units.filter((u) => u.system === "metric");
    return { imperial, metric };
  }, [category]);

  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  const toUnit = category.units.find((u) => u.id === toUnitId);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Декоративный фон */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[120px] opacity-20 bg-gradient-to-b transition-colors duration-500",
            accent.gradient
          )}
        />
      </div>

      {/* Заголовок */}
      <header className="relative z-10 px-4 sm:px-6 pt-10 sm:pt-14 pb-6">
        <div className="relative max-w-5xl mx-auto text-center">
          {/* Переключатель темы: в тёмной теме предлагает светлую и наоборот */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={
              theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"
            }
            title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            className="absolute right-0 top-0 h-10 w-10 rounded-full border-border bg-card/50 text-muted-foreground hover:text-foreground transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Конвертер единиц
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Английская (имперская) система&nbsp;&nbsp;↔&nbsp;&nbsp;Метрическая
            система
          </p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="relative z-10 flex-1 px-4 sm:px-6 pb-8">
        <div className="max-w-5xl mx-auto">
          {/* Выбор категории */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 mb-8">
            {categories.map((cat) => {
              const CatIcon = iconMap[cat.icon];
              const catAccent = accentMap[cat.accent];
              const isActive = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={cn(
                    "group relative flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl border transition-all duration-300",
                    "hover:scale-[1.02] active:scale-[0.98]",
                    isActive
                      ? cn(catAccent.bg, catAccent.border, catAccent.glow)
                      : "bg-card/30 border-border hover:border-border/80"
                  )}
                  aria-label={cat.name}
                >
                  <CatIcon
                    className={cn(
                      "h-5 w-5 sm:h-6 sm:w-6 transition-colors",
                      isActive ? catAccent.text : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs sm:text-sm font-medium transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Карточка конвертера */}
          <Card
            className={cn(
              "relative overflow-hidden border bg-card/50 backdrop-blur-sm transition-all duration-500",
              accent.border,
              accent.glow
            )}
          >
            {/* Верхняя подсветка */}
            <div
              className={cn(
                "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-40",
                accent.text
              )}
            />

            <div className="p-5 sm:p-8">
              {/* Заголовок категории */}
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div
                  className={cn(
                    "flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border",
                    accent.bg,
                    accent.border
                  )}
                >
                  <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", accent.text)} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold">
                    {category.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Выберите единицы и введите значение
                  </p>
                </div>
              </div>

              {/* Сетка: из → в */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-start">
                {/* Из */}
                <div className="space-y-3">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Из
                  </label>
                  <Input
                    type="text"
                    inputMode="decimal"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="0"
                    className={cn(
                      "h-14 sm:h-16 text-2xl sm:text-3xl font-semibold bg-background/50 border-border",
                      accent.ring
                    )}
                  />
                  <Select value={fromUnitId} onValueChange={setFromUnitId}>
                    <SelectTrigger
                      className={cn(
                        "h-12 bg-background/50",
                        accent.ring
                      )}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel className="text-xs text-muted-foreground">
                          Английская система
                        </SelectLabel>
                        {groupedUnits.imperial.map((unit) => (
                          <SelectItem key={unit.id} value={unit.id}>
                            {unit.name} ({unit.short})
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectGroup>
                        <SelectLabel className="text-xs text-muted-foreground">
                          Метрическая система
                        </SelectLabel>
                        {groupedUnits.metric.map((unit) => (
                          <SelectItem key={unit.id} value={unit.id}>
                            {unit.name} ({unit.short})
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                {/* Кнопка обмена */}
                <div className="flex md:flex-col items-center justify-center pt-8 md:pt-12">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleSwap}
                    className={cn(
                      "h-12 w-12 rounded-full border bg-background/50 hover:bg-background",
                      accent.border,
                      accent.text,
                      "hover:scale-110 active:scale-95 transition-transform"
                    )}
                    aria-label="Поменять единицы местами"
                  >
                    <ArrowLeftRight className="h-5 w-5" />
                  </Button>
                </div>

                {/* В */}
                <div className="space-y-3">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    В
                  </label>
                  <div
                    className={cn(
                      "h-14 sm:h-16 flex items-center px-4 rounded-lg border bg-background/30 text-2xl sm:text-3xl font-semibold",
                      accent.border
                    )}
                  >
                    <span
                      className={cn(
                        "truncate",
                        result ? "text-foreground" : "text-muted-foreground/40"
                      )}
                    >
                      {result || "—"}
                    </span>
                  </div>
                  <Select value={toUnitId} onValueChange={setToUnitId}>
                    <SelectTrigger
                      className={cn(
                        "h-12 bg-background/50",
                        accent.ring
                      )}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel className="text-xs text-muted-foreground">
                          Английская система
                        </SelectLabel>
                        {groupedUnits.imperial.map((unit) => (
                          <SelectItem key={unit.id} value={unit.id}>
                            {unit.name} ({unit.short})
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectGroup>
                        <SelectLabel className="text-xs text-muted-foreground">
                          Метрическая система
                        </SelectLabel>
                        {groupedUnits.metric.map((unit) => (
                          <SelectItem key={unit.id} value={unit.id}>
                            {unit.name} ({unit.short})
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Строка результата */}
              {result && fromUnit && toUnit && (
                <div className="mt-6 sm:mt-8 p-4 rounded-lg bg-background/30 border border-border/50">
                  <p className="text-sm sm:text-base text-muted-foreground text-center">
                    <span className="font-semibold text-foreground">
                      {inputValue || "0"} {fromUnit.short}
                    </span>
                    {" = "}
                    <span className={cn("font-bold", accent.text)}>
                      {result} {toUnit.short}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Информационная карточка */}
          <div className="mt-6 p-4 rounded-lg border border-border/50 bg-card/30">
            <div className="flex gap-3">
              <Info className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  <span className="text-foreground font-medium">
                    Английская (имперская) система
                  </span>{" "}
                  используется в США, Либерии и Мьянме. Остальной мир применяет{" "}
                  <span className="text-foreground font-medium">
                    метрическую систему
                  </span>
                  .
                </p>
                <p>
                  Введите число в левое поле, выберите единицы — результат
                  пересчитается автоматически. Кнопкой{" "}
                  <ArrowLeftRight className="inline h-3.5 w-3.5" /> можно поменять
                  единицы местами.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Подвал */}
      <footer className="relative z-10 mt-auto border-t border-border/50 px-4 sm:px-6 py-6">
        <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground">
          <p>
            Конвертер единиц измерения · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
