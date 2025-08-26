const fetchMarkdown = async (fileName) => {
    try {
        const response = await fetch(`/markdown-templates/${fileName}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${fileName}: ${response.status}`);
        }
        const text = await response.text();
        return text;
    } catch (error) {
        console.error("Lỗi khi đọc file Markdown:", error);
        return null;
    }
};

export default fetchMarkdown;