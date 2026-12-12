// CRAFTORA is focused only on art, handmade crafts, jewellery and bird-themed creations.
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`
export const categories = [
 {id:1,name:'Paintings & Canvas Art',icon:'bi-palette',description:'Original art and colourful canvases',image:'photo-1579783902614-a3fb3927b6a5'},
 {id:2,name:'Handmade Earrings',icon:'bi-gem',description:'Unique earrings made with love',image:'photo-1611652022419-a9419f74343d'},
 {id:3,name:'Handmade Jewellery',icon:'bi-stars',description:'Beaded, clay and resin jewellery',image:'photo-1617038220319-276d3cfab638'},
 {id:4,name:'Bird Art & Crafts',icon:'bi-feather',description:'Bird paintings, paper birds and decor',image:'photo-1444464666168-49d633b86797'},
 {id:5,name:'Resin Art',icon:'bi-droplet-half',description:'Glossy handmade resin creations',image:'photo-1490312278390-ab64016e0aa9'},
 {id:6,name:'Clay & Pottery Art',icon:'bi-flower1',description:'Hand-shaped clay art and pottery',image:'photo-1565193566173-7a0ee3dbe261'},
 {id:7,name:'Crochet & Yarn Crafts',icon:'bi-heart',description:'Cute handmade crochet creations',image:'photo-1606728035253-49e8a23146de'},
 {id:8,name:'Macrame & Wall Hangings',icon:'bi-house-heart',description:'Hand-knotted decor for your walls',image:'photo-1490312278390-ab64016e0aa9'},
 {id:9,name:'Paper & Origami Art',icon:'bi-scissors',description:'Creative paper flowers and folded art',image:'photo-1513475382585-d06e58bcb0e0'},
 {id:10,name:'DIY Handmade Craft Kits',icon:'bi-box-seam',description:'Make your own beautiful creations',image:'photo-1452860606245-08befc0ff44b'}
]
const rows = [
 ['Paintings & Canvas Art','Sunset Acrylic Canvas Painting',899,'photo-1579783902614-a3fb3927b6a5'],['Paintings & Canvas Art','Floral Watercolour Artwork',649,'photo-1513364776144-60967b0f800f'],['Paintings & Canvas Art','Abstract Texture Canvas Art',1199,'photo-1541961017774-22349e4a1262'],
 ['Handmade Earrings','Pastel Clay Stud Earrings',249,'photo-1611652022419-a9419f74343d'],['Handmade Earrings','Boho Terracotta Drop Earrings',329,'photo-1617038220319-276d3cfab638'],['Handmade Earrings','Floral Handmade Dangle Earrings',299,'photo-1535632066927-ab7c9ab60908'],
 ['Handmade Jewellery','Rainbow Beaded Bracelet',279,'photo-1611591437281-460bfbe1220a'],['Handmade Jewellery','Pearl Charm Necklace',499,'photo-1515562141207-7a88fb7ce338'],['Handmade Jewellery','Resin Pendant Jewellery Set',599,'photo-151 jewelry'],
 ['Bird Art & Crafts','Colourful Kingfisher Bird Painting',799,'photo-1444464666168-49d633b86797'],['Bird Art & Crafts','Hand-painted Wooden Bird Decor',449,'photo-1552728089-57bdde30beb3'],['Bird Art & Crafts','Paper Origami Birds Set',299,'photo-1452570053594-1b985d6ea890'],
 ['Resin Art','Ocean Wave Resin Coasters',549,'photo-1582201942988-13e60e4556ee'],['Resin Art','Pressed Flower Resin Bookmark',249,'photo-1490312278390-ab64016e0aa9'],['Resin Art','Rainbow Resin Trinket Tray',399,'photo-1577083552431-6e5fd01aa342'],
 ['Clay & Pottery Art','Handmade Mini Ceramic Vase',499,'photo-1565193566173-7a0ee3dbe261'],['Clay & Pottery Art','Air-Dry Clay Floral Bowl',379,'photo-1578749556568-bc2c40e68b61'],['Clay & Pottery Art','Miniature Clay Animal Set',349,'photo-1565193566173-7a0ee3dbe261'],
 ['Crochet & Yarn Crafts','Crochet Daisy Keychain',199,'photo-1606728035253-49e8a23146de'],['Crochet & Yarn Crafts','Handmade Crochet Flower Bouquet',699,'photo-1604881988758-f76ad2f7ad6f'],['Crochet & Yarn Crafts','Cute Crochet Bird Plushie',449,'photo-152м'],
 ['Macrame & Wall Hangings','Boho Macrame Wall Hanging',899,'photo-1490312278390-ab64016e0aa9'],['Macrame & Wall Hangings','Mini Macrame Plant Hanger',399,'photo-1497250681960-ef046c08a56e'],['Macrame & Wall Hangings','Hand-knotted Rainbow Wall Art',549,'photo-151351裝'],
 ['Paper & Origami Art','Handmade Paper Flower Bouquet',349,'photo-1490750967868-88aa4486c946'],['Paper & Origami Art','3D Origami Bird Decor',229,'photo-1513475382585-d06e58bcb0e0'],['Paper & Origami Art','Quilled Floral Greeting Art',299,'photo-1524995997946-a1c2e315a42f'],
 ['DIY Handmade Craft Kits','DIY Clay Earring Making Kit',599,'photo-1452860606245-08befc0ff44b'],['DIY Handmade Craft Kits','Beginner Watercolour Art Kit',749,'photo-1525909002-1b05e0c869d8'],['DIY Handmade Craft Kits','Handmade Bird Art Kit',499,'photo-1500530855697-b586d89ba3ee']
]
const safeImages = ['photo-1529139574466-a303027c1d8b','photo-1512436991641-6745cdb1723f','photo-1523381210434-271e8be1f52b','photo-1490481651871-ab68de25d43d','photo-1528459801416-a9e53bbf4e17','photo-1519682337058-a94d519337bc','photo-1516979187457-637abb4f9353','photo-1512820790803-83ca734da794','photo-1515377905703-c4788e51af15','photo-1503602642458-232111445657','photo-1494438639946-1ebd1d20bf85','photo-1506794778202-cad84cf45f1d','photo-1503342217505-b0a15ec3261c','photo-1513364776144-60967b0f800f','photo-1579783902614-a3fb3927b6a5','photo-1541961017774-22349e4a1262','photo-1611652022419-a9419f74343d','photo-1617038220319-276d3cfab638','photo-1535632066927-ab7c9ab60908','photo-1444464666168-49d633b86797','photo-1552728089-57bdde30beb3','photo-1452570053594-1b985d6ea890','photo-1582201942988-13e60e4556ee','photo-1577083552431-6e5fd01aa342','photo-1565193566173-7a0ee3dbe261','photo-1578749556568-bc2c40e68b61','photo-1606728035253-49e8a23146de','photo-1604881988758-f76ad2f7ad6f','photo-1490750967868-88aa4486c946','photo-1513475382585-d06e58bcb0e0']
const used = new Set()
export const products = rows.map(([category,name,price,img],i)=>{
 let image = img
 if (!/^photo-[a-zA-Z0-9-]+$/.test(image) || used.has(image)) image = safeImages.find(x=>!used.has(x)) || `https://picsum.photos/seed/craftora-art-${i+1}/900/900`
 used.add(image)
 return {id:i+1,category,name,price,rating:[4.8,4.7,4.9,4.6,4.8][i%5],stock:8+(i%19),description:`A unique handmade ${name.toLowerCase()}, carefully selected for art lovers and creative homes. Each piece celebrates colour, imagination and the joy of making.`,image,tag:['Handmade','Bestseller','Artist pick','New arrival'][i%4]}
})
export const imageUrl = (id,width=900) => id?.startsWith('http') ? id : photo(id)
