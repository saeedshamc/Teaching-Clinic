export interface Photo {
  id: number;
  title: string;
  url: string;
  thumb: string;
  category: string;
  tags: string[];
  likes: number;
}

export const categories = ["طبیعت", "شهری", "پرتره", "معماری", "غذا"];

export const photos: Photo[] = [
  { id: 1, title: "کوهستان", url: "https://picsum.photos/1200/800?random=1", thumb: "https://picsum.photos/400/300?random=1", category: "طبیعت", tags: ["کوه", "برف"], likes: 45 },
  { id: 2, title: "شهر شب", url: "https://picsum.photos/1200/800?random=2", thumb: "https://picsum.photos/400/300?random=2", category: "شهری", tags: ["شب", "نور"], likes: 38 },
  { id: 3, title: "پرتره", url: "https://picsum.photos/1200/800?random=3", thumb: "https://picsum.photos/400/300?random=3", category: "پرتره", tags: ["چهره", "استودیویی"], likes: 62 },
  { id: 4, title: "ساختمان", url: "https://picsum.photos/1200/800?random=4", thumb: "https://picsum.photos/400/300?random=4", category: "معماری", tags: ["مدرن", "شیشه"], likes: 29 },
  { id: 5, title: "غروب", url: "https://picsum.photos/1200/800?random=5", thumb: "https://picsum.photos/400/300?random=5", category: "طبیعت", tags: ["غروب", "دریا"], likes: 51 },
  { id: 6, title: "رستوران", url: "https://picsum.photos/1200/800?random=6", thumb: "https://picsum.photos/400/300?random=6", category: "غذا", tags: ["رنگی", "سفره"], likes: 33 },
  { id: 7, title: "خیابان بارانی", url: "https://picsum.photos/1200/800?random=7", thumb: "https://picsum.photos/400/300?random=7", category: "شهری", tags: ["باران", "انعکاس"], likes: 47 },
  { id: 8, title: "جنگل", url: "https://picsum.photos/1200/800?random=8", thumb: "https://picsum.photos/400/300?random=8", category: "طبیعت", tags: ["سبز", "مه"], likes: 55 },
];
