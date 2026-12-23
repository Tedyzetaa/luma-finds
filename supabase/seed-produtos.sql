-- Luma Finds — produtos do Pinterest da Clara (@lumafinds0171, aba Criados)
-- Rode no SQL Editor do Supabase depois da migration.sql.
-- Idempotente: não duplica produto com o mesmo link de destino.
-- Sem preço (o Pinterest não exibe) e com imagem provisória por categoria;
-- troque a imagem de cada produto pelo painel admin quando tiver a foto.

insert into public.products (titulo, descricao, categoria, preco, imagem_url, link_afiliado, destaque, ativo)
select v.titulo, v.descricao, v.categoria, null, v.imagem, v.link, v.destaque, true
from (values
  ('The Complete Budget Planner Printable | 40-Page Financial Planner PDF',
   'A 40-page printable financial planner to organize monthly expenses, income and bills, savings goals and debt. Fillable PDF in US Letter and A4, instant download.',
   'Printable Planners', '/categorias/printable-planners.svg',
   'https://payhip.com/b/veiMV', true),
  ('Pink Striped Wallpaper – Elegant Entryway Makeover Before and After',
   'Before-and-after entryway makeover with pink striped wallpaper — decor ideas for entryways, hallways and living rooms.',
   'Wallpaper', '/categorias/wallpaper.svg',
   'https://tidd.ly/4AtyxLo', false),
  ('Pastel Butterfly Wall Art – Whimsical Colorful Prints for Kids Rooms',
   'Pastel butterfly prints for kids rooms and playrooms, in soft whimsical tones.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4jEKEA8', false),
  ('Geometric Wallpaper – Colorful Mid-Century Modern Wall Design',
   'Colorful geometric wallpaper in mid-century modern style for living rooms, bedrooms, offices and entryways.',
   'Wallpaper', '/categorias/wallpaper.svg',
   'https://tidd.ly/4lijLDg', false),
  ('Large Abstract Wall Art – Surreal Portrait Art Print for Modern Interiors',
   'Large abstract surreal portrait print for living rooms, bedrooms, offices and entryways.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4gD3UvL', false),
  ('Minimalist Surreal Wall Art – Aqua Abstract Ocean Art for Modern Homes',
   'Minimalist surreal wall art in aqua and blue tones for living rooms, bedrooms and offices.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4jSOMLx', false),
  ('Optical Illusion Wall Art – Minimalist Black and White Surreal Portrait',
   'Black and white surreal portrait with an optical illusion feel, for modern minimalist interiors.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/3VF9yXg', false),
  ('Minimalist Surreal Wall Art – Dreamlike Landscape Print for Modern Homes',
   'Dreamlike minimalist surreal landscape print for living rooms, bedrooms and offices.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4BvmM8a', false),
  ('Surreal Wall Art – Vintage Futuristic Art Print for Creative Spaces',
   'Vintage futuristic surreal print for living rooms, bedrooms, offices and studios.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4Awiyw2', false),
  ('Floral Gallery Wall Art – Aesthetic Home Office Decor',
   'Floral gallery wall art for home offices, living rooms and bedrooms, in a cottagecore style.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/3VFye1O', false),
  ('Dining Room Wallpaper Ideas – Before & After Makeover',
   'Before-and-after dining room makeover with floral wallpaper and wall molding.',
   'Wallpaper', '/categorias/wallpaper.svg',
   'https://tidd.ly/3Y0yLfm', false),
  ('Pisces Wall Art – Retro Zodiac Poster for Aesthetic Interiors',
   'Retro Pisces zodiac poster, giclée printed on premium 200gsm matte paper in Phoenix, AZ, in several sizes.',
   'Posters', '/categorias/posters.svg',
   'https://tidd.ly/4fxnNnH', false),
  ('Brazil Travel Poster – Colorful Vintage Inspired Wall Art',
   'Colorful vintage-inspired Brazil travel poster, giclée printed on premium 200gsm matte paper in Phoenix, AZ, in several sizes.',
   'Posters', '/categorias/posters.svg',
   'https://tidd.ly/49QbX4F', false),
  ('Colorful Abstract Wall Art for Modern Living Rooms',
   'Colorful abstract wall art for modern living rooms, offices and bedrooms.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4tMPHSo', false),
  ('Living Room Wall Decor Ideas to Refresh Your Space',
   'Living room wall decor ideas — prints, gallery walls and wallpaper to refresh your space.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/4jFPqfh', false),
  ('Funny Cat Wall Art: Quirky Bathroom Decor for Cat Lovers',
   'Funny cat wall art for bathrooms, giclée printed on premium 200gsm matte paper in Phoenix, AZ, in several sizes.',
   'Wall Art', '/categorias/wall-art.svg',
   'https://tidd.ly/3VxmG0d', false)
) as v(titulo, descricao, categoria, imagem, link, destaque)
where not exists (
  select 1 from public.products p
  where p.link_afiliado = v.link
);
