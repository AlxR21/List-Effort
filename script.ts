import  prisma  from "./lib/prisma";

async function main() {
  // Create a new user with a post
  const user = await prisma.playlist.create({
    data: {
      title: "Alice's Playlist",
      media: "https://example.com/media.mp3",
    },
  });
  console.log("Created playlist:", user);

  // Fetch all playlists
  const allPlaylists = await prisma.playlist.findMany();
  console.log("All playlists:", JSON.stringify(allPlaylists, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });