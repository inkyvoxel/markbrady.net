export default function (eleventyConfig) {
	eleventyConfig.addPassthroughCopy({
		"src/robots.txt": "robots.txt",
		"src/_headers": "_headers",
		"src/sitemap.xml": "sitemap.xml",
	});

	return { dir: { input: "src" } };
}
