-- SecretSanta seed data: catalogues only (no users).

insert into public.gift_categories (slug, name, icon, sort_order) values
  ('toys-games', 'Toys & Games', '🧸', 1),
  ('electronics', 'Electronics', '💻', 2),
  ('books-learning', 'Books & Learning', '📚', 3),
  ('fashion-accessories', 'Fashion & Accessories', '👜', 4),
  ('home-lifestyle', 'Home & Lifestyle', '🏠', 5),
  ('beauty-self-care', 'Beauty & Self-Care', '💖', 6),
  ('sports-outdoor', 'Sports & Outdoor', '⚽', 7);

-- Starter gifts, matching src/features/gift-finder/sample-gifts.ts.
insert into public.gifts (id, category_id, name, description, price, currency, rating, review_count, badge, recipients, image_url)
select g.id::uuid, c.id, g.name, g.description, g.price, 'GBP', g.rating, g.review_count, g.badge, g.recipients::text[], g.image_url
from (values
  ('00000000-0000-4000-8000-000000000001', 'toys-games', 'Nintendo Switch', 'Handheld and TV games console for the whole family.', 299.99, 4.8, 2300, 'best-seller', '{kids,men,women,friends}', '/images/gifts/products/game-console.webp'),
  ('00000000-0000-4000-8000-000000000002', 'electronics', 'Wireless Earbuds', 'Compact earbuds with a charging case.', 79.99, 4.7, 1800, 'popular', '{men,women,friends}', '/images/gifts/products/wireless-earbuds.webp'),
  ('00000000-0000-4000-8000-000000000003', 'toys-games', 'LEGO Building Set', 'A city rescue helicopter to build and play with.', 34.99, 4.8, 1200, 'great-value', '{kids}', '/images/gifts/products/building-set.webp'),
  ('00000000-0000-4000-8000-000000000004', 'toys-games', 'Teddy Bear', 'A soft, cuddly bear in a red Christmas scarf.', 24.99, 4.9, 1500, 'for-kids', '{kids}', '/images/gifts/products/teddy-bear.webp'),
  ('00000000-0000-4000-8000-000000000005', 'electronics', 'Smart Watch', 'Fitness tracking, notifications and a week of battery.', 129.99, 4.7, 1100, 'christmas-favourite', '{men,women}', '/images/gifts/products/smart-watch.webp'),
  ('00000000-0000-4000-8000-000000000006', 'electronics', 'Mini Drone', 'An easy-to-fly camera drone for beginners.', 49.99, 4.6, 987, 'new', '{kids,men,friends}', '/images/gifts/products/mini-drone.webp'),
  ('00000000-0000-4000-8000-000000000007', 'beauty-self-care', 'Perfume Gift Set', 'A warm, sweet fragrance in a festive gift box.', 59.99, 4.8, 745, 'for-her', '{women}', '/images/gifts/products/perfume-set.webp'),
  ('00000000-0000-4000-8000-000000000008', 'electronics', 'Noise Cancelling Headphones', 'Over-ear headphones for quiet journeys.', 99.99, 4.7, 642, 'for-him', '{men,friends}', '/images/gifts/products/headphones.webp'),
  ('00000000-0000-4000-8000-000000000009', 'sports-outdoor', 'Reusable Water Bottle', 'Insulated steel bottle with a Christmas tree print.', 19.99, 4.6, 521, 'eco-friendly', '{men,women,kids,friends}', '/images/gifts/products/water-bottle.webp'),
  ('00000000-0000-4000-8000-000000000010', 'fashion-accessories', 'Christmas Socks', 'Chunky knitted socks with a Nordic pattern.', 14.99, 4.7, 498, 'under-20', '{men,women,kids,friends}', '/images/gifts/products/christmas-socks.webp'),
  ('00000000-0000-4000-8000-000000000011', 'home-lifestyle', 'Knitted Reindeer Blanket', 'Soft oversized throw for long winter evenings.', 39.00, 4.5, 410, null, '{men,women,friends}', null),
  ('00000000-0000-4000-8000-000000000012', 'home-lifestyle', 'Scented Candle Trio', 'Cinnamon, pine and orange candles in tins.', 24.00, 4.6, 380, null, '{women,friends}', null),
  ('00000000-0000-4000-8000-000000000013', 'home-lifestyle', 'Gingerbread Baking Kit', 'Cutters, icing bags and a family recipe card.', 28.00, 4.4, 260, null, '{kids}', null),
  ('00000000-0000-4000-8000-000000000014', 'home-lifestyle', 'Hot Chocolate Gift Set', 'Three cocoas, marshmallows and a mug.', 22.00, 4.7, 455, 'popular', '{men,women,friends}', null),
  ('00000000-0000-4000-8000-000000000015', 'electronics', 'Instant Print Camera', 'Prints photos on the spot at parties.', 79.00, 4.5, 330, null, '{women,friends}', null),
  ('00000000-0000-4000-8000-000000000016', 'books-learning', 'Illustrated Christmas Stories', 'A hardback collection of classic winter tales.', 19.00, 4.8, 290, 'under-20', '{kids}', null),
  ('00000000-0000-4000-8000-000000000017', 'books-learning', 'Beginner Watercolour Set', 'Paints, brushes and a guided sketchbook.', 32.00, 4.5, 175, null, '{women,friends}', null),
  ('00000000-0000-4000-8000-000000000018', 'toys-games', 'Build-Your-Own Snow Globe', 'Craft kit with figures, glitter and globes.', 18.00, 4.3, 140, 'for-kids', '{kids}', null),
  ('00000000-0000-4000-8000-000000000019', 'toys-games', 'Wooden Train Set', 'Thirty-piece track with a little steam engine.', 45.00, 4.7, 220, null, '{kids}', null),
  ('00000000-0000-4000-8000-000000000020', 'fashion-accessories', 'Cashmere-Blend Scarf', 'A soft, warm scarf in a gift box.', 35.00, 4.6, 310, null, '{men,women}', null),
  ('00000000-0000-4000-8000-000000000021', 'fashion-accessories', 'Leather Wallet', 'Slim wallet with room for cards and notes.', 29.99, 4.5, 270, 'for-him', '{men}', null),
  ('00000000-0000-4000-8000-000000000022', 'beauty-self-care', 'Skincare Gift Box', 'Cleanser, serum and moisturiser minis.', 42.00, 4.6, 360, 'for-her', '{women}', null),
  ('00000000-0000-4000-8000-000000000023', 'sports-outdoor', 'Yoga Mat', 'Non-slip mat with a carry strap.', 27.50, 4.5, 240, null, '{men,women,friends}', null),
  ('00000000-0000-4000-8000-000000000024', 'sports-outdoor', 'Insulated Camping Mug', 'Keeps cocoa hot on frosty walks.', 16.99, 4.4, 190, 'eco-friendly', '{men,friends}', null),
  ('00000000-0000-4000-8000-000000000025', 'home-lifestyle', 'Knitting Starter Kit', 'Yarn, needles and a pattern for a first scarf.', 27.00, 4.3, 120, null, '{women,friends}', null)
) as g(id, category_slug, name, description, price, rating, review_count, badge, recipients, image_url)
join public.gift_categories c on c.slug = g.category_slug;

-- Starter card templates, matching src/features/christmas-cards/sample-templates.ts.
insert into public.card_templates (id, slug, name, category, background_url, default_message, default_font, default_text_color, default_background_color, sort_order) values
  ('00000000-0000-4000-9000-000000000001', 'winter-village', 'Winter Village', 'winter-wonderland', '/images/cards/templates/winter-village.webp', 'Merry Christmas! Wishing you a cosy winter full of light.', 'handwritten', '#ffffff', '#1e3a8a', 1),
  ('00000000-0000-4000-9000-000000000002', 'santa-greeting', 'Santa Greeting', 'santa-friends', '/images/cards/templates/santa-greeting.webp', 'Ho-ho-ho! Merry Christmas from Santa and me.', 'handwritten', '#ffffff', '#1d4ed8', 2),
  ('00000000-0000-4000-9000-000000000003', 'cute-reindeer', 'Cute Reindeer', 'cute', '/images/cards/templates/cute-reindeer.webp', 'Sending you dear wishes for a merry Christmas!', 'handwritten', '#b91c1c', '#fff1f2', 3),
  ('00000000-0000-4000-9000-000000000004', 'snowman-joy', 'Snowman Joy', 'santa-friends', '/images/cards/templates/snowman-joy.webp', 'Season''s greetings! Hope your holidays are snow much fun.', 'handwritten', '#1e3a8a', '#e0f2fe', 4),
  ('00000000-0000-4000-9000-000000000005', 'christmas-tree', 'Christmas Tree', 'classic', '/images/cards/templates/christmas-tree.webp', 'Merry Christmas and a happy new year!', 'handwritten', '#b91c1c', '#fff7ed', 5),
  ('00000000-0000-4000-9000-000000000006', 'ornament-wishes', 'Ornament Wishes', 'elegant', '/images/cards/templates/ornament-wishes.webp', 'Best wishes for a merry Christmas!', 'serif', '#ffffff', '#b91c1c', 6),
  ('00000000-0000-4000-9000-000000000007', 'snowy-night', 'Snowy Night', 'classic', '/images/cards/templates/snowy-night.webp', 'Merry Christmas! May your night be calm and bright.', 'handwritten', '#ffffff', '#312e81', 7),
  ('00000000-0000-4000-9000-000000000008', 'gingerbread', 'Gingerbread', 'festive-treats', '/images/cards/templates/gingerbread.webp', 'Merry Christmas! Hope it''s full of sweet treats.', 'handwritten', '#b91c1c', '#fff7ed', 8),
  ('00000000-0000-4000-9000-000000000009', 'fireplace-cheer', 'Fireplace Cheer', 'traditional', '/images/cards/templates/fireplace-cheer.webp', 'Warmest Christmas wishes from our home to yours.', 'serif', '#ffffff', '#7f1d1d', 9),
  ('00000000-0000-4000-9000-000000000010', 'happy-holiday', 'Happy Holiday', 'cute', '/images/cards/templates/happy-holiday.webp', 'Happy holidays! Stay warm and cosy.', 'handwritten', '#1e3a8a', '#dbeafe', 10);

-- Starter games, matching src/features/christmas-games/sample-games.ts.
insert into public.games (id, slug, name, tagline, description, category, badge, rating, play_count, image_url, sort_order) values
  ('00000000-0000-4000-a000-000000000001', 'christmas-memory', 'Christmas Memory', 'Match the festive pairs!', 'Flip the tiles and find every matching pair of festive pictures in as few moves as you can.', 'card', 'popular', 4.8, 12000, '/images/games/games/christmas-memory.webp', 1),
  ('00000000-0000-4000-a000-000000000002', 'christmas-quiz', 'Christmas Quiz', 'Test your Christmas knowledge!', 'Questions about Christmas traditions, films, songs and food from around the world.', 'quiz', 'hot', 4.7, 8900, '/images/games/games/christmas-quiz.webp', 2),
  ('00000000-0000-4000-a000-000000000003', 'santa-runner', 'Santa Runner', 'Help Santa collect gifts!', 'Jump across snowy rooftops with Santa and grab every present on the way.', 'action', null, 4.6, 7500, '/images/games/games/santa-runner.webp', 3),
  ('00000000-0000-4000-a000-000000000004', 'catch-the-gifts', 'Catch the Gifts', 'Catch as many gifts as you can!', 'Move the basket to catch falling presents, and keep clear of the lumps of coal.', 'arcade', null, 4.7, 6800, '/images/games/games/catch-the-gifts.webp', 4),
  ('00000000-0000-4000-a000-000000000005', 'word-search', 'Word Search', 'Find hidden Christmas words!', 'Hunt for festive words hidden across, down and diagonally before time runs out.', 'puzzle', null, 4.5, 5300, '/images/games/games/word-search.webp', 5),
  ('00000000-0000-4000-a000-000000000006', 'find-the-differences', 'Find the Differences', 'Spot the differences!', 'Two snowy scenes look the same, but they aren''t. Find every difference.', 'hidden-object', null, 4.6, 4900, '/images/games/games/find-the-differences.webp', 6),
  ('00000000-0000-4000-a000-000000000007', 'decorate-the-tree', 'Decorate the Tree', 'Add ornaments to the tree!', 'Hang baubles, lights and a star to make the most beautiful tree in town.', 'puzzle', null, 4.7, 6100, '/images/games/games/decorate-the-tree.webp', 7),
  ('00000000-0000-4000-a000-000000000008', 'snowball-fight', 'Snowball Fight', 'Defeat your opponent!', 'Duck, aim and throw. Win the snowball fight against a friend.', 'multiplayer', null, 4.6, 4200, '/images/games/games/snowball-fight.webp', 8);

insert into public.achievements (slug, name, description, icon, points, criteria) values
  ('first-door', 'First Door', 'Open your first advent door.', 'door-open', 10, '{"advent_doors": 1}'),
  ('advent-week', 'One Week In', 'Open 7 advent doors.', 'calendar-days', 25, '{"advent_doors": 7}'),
  ('advent-complete', 'Advent Champion', 'Open all 25 advent doors.', 'trophy', 100, '{"advent_doors": 25}'),
  ('first-card', 'Card Maker', 'Create your first Christmas card.', 'mail', 10, '{"cards": 1}'),
  ('first-game', 'Game On', 'Save your first game score.', 'gamepad-2', 10, '{"scores": 1}'),
  ('wishlist-5', 'Wish Upon a Star', 'Save 5 gifts to your wishlist.', 'star', 15, '{"wishlist": 5}'),
  ('organiser', 'Head Elf', 'Organise a Secret Santa exchange.', 'users', 20, '{"groups_owned": 1}');

insert into public.advent_doors (day, title, surprise_type, content, reward_points) values
  (1, 'Welcome to Advent', 'fact', 'The first printed advent calendars appeared in Germany in the early 1900s.', 5),
  (2, 'Hot Cocoa', 'recipe', 'Warm milk with dark chocolate, a pinch of cinnamon and a dash of vanilla.', 5),
  (3, 'Paper Snowflakes', 'craft', 'Fold a square of paper into a triangle three times, cut shapes into the edges and unfold.', 5),
  (4, 'Bonus Points', 'reward', 'A little gift from the elves: bonus points for coming back!', 15),
  (5, 'Shoes by the Door', 'fact', 'In parts of Europe, children leave shoes out on 5 December to be filled with treats.', 5),
  (6, 'The Little Fir Tree', 'story', 'A small fir tree wished to be tall, until it learned it was just the right size for a family''s living room.', 5),
  (7, 'Quiz Time', 'game', 'Play the Christmas Quiz today for a festive challenge.', 5),
  (8, 'Gingerbread', 'recipe', 'Cream butter and brown sugar, add molasses, ginger and cinnamon, then flour. Chill, cut and bake.', 5),
  (9, 'Pine Cone Elves', 'craft', 'Glue a felt hat and a wooden bead face onto a pine cone.', 5),
  (10, 'Tree Lights', 'fact', 'Electric Christmas tree lights were first shown off in 1882.', 5),
  (11, 'Double Points', 'reward', 'The elves doubled your points today.', 20),
  (12, 'The Snowman''s Scarf', 'story', 'A snowman lent his scarf to a cold bird and found that the warmth came back to him.', 5),
  (13, 'St Lucia''s Day', 'fact', 'In Sweden, 13 December is celebrated with candlelit processions and saffron buns.', 5),
  (14, 'Memory Match', 'game', 'Play Christmas Memory and beat your best time.', 5),
  (15, 'Cinnamon Stars', 'recipe', 'Whisk egg whites with sugar, fold in ground almonds and cinnamon, cut into stars and bake low.', 5),
  (16, 'Orange Garland', 'craft', 'Dry thin orange slices in a low oven and thread them on twine.', 5),
  (17, 'Halfway Treat', 'reward', 'You are past the halfway mark. Enjoy some bonus points!', 15),
  (18, 'Gift Wrapping', 'fact', 'Wrapping paper as we know it became popular in the 1910s, when a shop ran out of tissue paper.', 5),
  (19, 'The Lost Mitten', 'story', 'One mitten, many forest animals, and a very crowded but very warm winter night.', 5),
  (20, 'Word Search', 'game', 'Find today''s festive words in the Word Search.', 5),
  (21, 'Winter Solstice', 'fact', 'Around 21 December the Northern Hemisphere has its longest night of the year.', 5),
  (22, 'Mulled Apple Juice', 'recipe', 'Simmer apple juice with orange peel, cloves and a cinnamon stick.', 5),
  (23, 'Gift Tags', 'craft', 'Cut tags from old Christmas cards and punch a hole for ribbon.', 5),
  (24, 'Christmas Eve', 'story', 'On the quietest night of the year, the whole town stayed up to watch for a sleigh.', 10),
  (25, 'Merry Christmas!', 'reward', 'You opened every door. Merry Christmas from all the elves!', 50);
