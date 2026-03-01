To get started, take a look at src/app/page.tsx.
# Verdant-AI


Read the src/lib/plantData.ts file. It confirms that the guide data, including the image URLs, is stored within this file.

The CareGuide interface includes an imageUrl property, which is currently using placeholder images (https://placehold.co/600x400.png). To use your own images for the guides, you'll need to:

Save your images: Create a folder in your project to store the images. A common practice is to create a public folder at the root of your project and then an images or guide-images subfolder within it. So, a path like public/images/guides/ would be a good place.

Name your image files: Give your image files descriptive names that relate to the guide content. For example:

"Basic Houseplant Care 101" could be basic-houseplant-care.jpg
"Understanding Plant Light Needs" could be understanding-light-needs.jpg
"Identifying Common Houseplant Pests" could be common-pests.jpg
"Repotting Your Plants: When and How" could be repotting-plants.jpg
"Common Watering Mistakes to Avoid" could be watering-mistakes.jpg
"Choosing the Right Soil for Your Plants" could be choosing-soil.jpg
Using lowercase letters, hyphens instead of spaces, and a relevant file extension (like .jpg or .png) is a good practice.

Update src/lib/plantData.ts: In the careGuides array, update the imageUrl property for each guide to point to the path of your saved image file relative to the public folder.

For example, if you save "Basic Houseplant Care 101" image as public/images/guides/basic-houseplant-care.jpg, you would change the imageUrl for that guide to /images/guides/basic-houseplant-care.jpg.
