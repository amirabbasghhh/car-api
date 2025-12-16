import { cars } from "../cars";

export default function handler(req, res) {
  const {
    id,
    name,
    color,
    province,
    minPrice,
    maxPrice,
    type,
    gearbox,
    sort,
    brand,
    page = "1",
    limit = "10",
  } = req.query;

  // اگر id داده شده، فقط همون خودرو را برگردان
  if (id) {
    const car = items.find(c => c.id === Number(id));
    if (!car) return res.status(404).json({ message: "خودرو یافت نشد" });
    return res.status(200).json(car);
  }

  // فیلترها
  let filteredCars = cars;

  if (name) filteredCars = filteredCars.filter(c => c.name.toLowerCase().includes(name.toLowerCase()));
  if (brand) filteredCars = filteredCars.filter(c => c.brand.toLowerCase().includes(brand.toLowerCase()));
  if (color) filteredCars = filteredCars.filter(c => c.color.toLowerCase() === color.toLowerCase());
  if (province) filteredCars = filteredCars.filter(c => c.province.toLowerCase() === province.toLowerCase());
  if (type) filteredCars = filteredCars.filter(c => c.type.toLowerCase() === type.toLowerCase());
  if (gearbox) filteredCars = filteredCars.filter(c => c.gearbox.toLowerCase() === gearbox.toLowerCase());
  if (minPrice) filteredCars = filteredCars.filter(c => c.price >= Number(minPrice));
  if (maxPrice) filteredCars = filteredCars.filter(c => c.price <= Number(maxPrice));

  // مرتب‌سازی
  if (sort) {
    if (sort === "price_asc") filteredCars.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") filteredCars.sort((a, b) => b.price - a.price);
    else if (sort === "year_asc") filteredCars.sort((a, b) => a.year - b.year);
    else if (sort === "year_desc") filteredCars.sort((a, b) => b.year - a.year);
  }

  // Pagination
  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Number(limit));
  const start = (pageNum - 1) * limitNum;
  const end = start + limitNum;

  const paginatedCars = filteredCars.slice(start, end);

  // اطلاعات pagination همراه با داده‌ها
  const response = {
    page: pageNum,
    limit: limitNum,
    total: filteredCars.length,
    totalPages: Math.ceil(filteredCars.length / limitNum),
    data: paginatedCars,
  };

  res.status(200).json(response);
}
