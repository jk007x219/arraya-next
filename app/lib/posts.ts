export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    tags?: string[];
};

const globalForPosts = global as unknown as { posts: Post[] };

const initialPosts: Post[] = [
    {
        slug: 'hello-nextjs',
        title: 'Hello Next.js!',
        excerpt: 'เริ่มต้นทำเว็บด้วย Next.js และ App Router',
        content: `Next.js คือ React Framework ที่ช่วยให้เราสร้างเว็บแอปได้อย่างมีประสิทธิภาพ
เหมาะทั้งสำหรับเว็บทั่วไปและเว็บขนาดใหญ่

หัวข้อที่บทความนี้จะพูดถึง
- แนวคิดพื้นฐานของ Next.js 
- การใช้งาน App Router
- การสร้าง Dynamic Route`,
        date: '2025-12-15',
        tags: ['nextjs', 'webdev'],
    },
    {
        slug: 'nextjs-performance',
        title: 'Next.js Performance',
        excerpt: 'เว็บเร็ว โหลดไว',
        content: `Next.js ช่วยปรับประสิทธิภาพเว็บอัตโนมัติ
ทั้งการโหลดหน้าและการจัดการ resource
ทำให้ผู้ใช้ได้รับประสบการณ์ที่ดีขึ้น`,
        date: '2025-12-17',
        tags: ['performance', 'nextjs'],
    },
    {
        slug: 'nextjs-routing',
        title: 'Next.js Routing',
        excerpt: 'การจัดการเส้นทาง',
        content: `Next.js ใช้โฟลเดอร์เป็นตัวกำหนดเส้นทาง
ช่วยให้เข้าใจโครงสร้างเว็บได้ง่าย
และลดความซับซ้อนของการเขียนโค้ด`,
        date: '2025-12-17',
        tags: ['nextjs', 'routing'],
    },
    {
        slug: 'server-client-components',
        title: 'Server & Client Components',
        excerpt: 'แนวคิดใหม่ของ React',
        content: `Next.js แยกการทำงานระหว่าง Server และ Client
ช่วยเพิ่มประสิทธิภาพ
และลดโค้ดที่ต้องรันบนฝั่งผู้ใช้`,
        date: '2025-12-17',
        tags: ['nextjs', 'react'],
    },
    {
        slug: 'nextjs-seo',
        title: 'SEO with Next.js',
        excerpt: 'ทำเว็บให้ค้นหาเจอง่าย',
        content: `Next.js รองรับ SEO ได้ดี
ผ่าน Metadata และการ render ฝั่ง server
ช่วยให้เว็บติดอันดับค้นหาได้ง่ายขึ้น`,
        date: '2025-12-17',
        tags: ['seo', 'nextjs'],
    }
];

if (!globalForPosts.posts) {
    globalForPosts.posts = initialPosts;
}

export function getPosts() {
    return globalForPosts.posts;
}

export function getPostBySlug(slug: string) {
    return globalForPosts.posts.find(p => p.slug === slug);
}

export function getAllPosts() {
    return globalForPosts.posts;
}

export function addPost(p: Post) {
    globalForPosts.posts = [p, ...globalForPosts.posts];
}

export function deletePost(slug: string) {
    globalForPosts.posts = globalForPosts.posts.filter(p => p.slug !== slug);
}

export function updatePost(slug: string, newData: Partial<Post>) {
    const index = globalForPosts.posts.findIndex(p => p.slug === slug);
    if (index !== -1) {
        globalForPosts.posts[index] = { ...globalForPosts.posts[index], ...newData };
    }
}