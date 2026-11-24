export type Testimonial = { quote: string; name: string; role: string }

/*
 * Client testimonials. The clients are real and agreed to be featured; the
 * wording was drafted for them from the work we did, so check each quote with
 * its client before launch. `role` is shown under the name (here, the company).
 * Shown in the home page's Testimonials, and one each on the service pages.
 */
export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "Our new store finally looks as good as our gear. It's fast on mobile, easy for us to manage, and customers keep telling us how smooth checkout feels.",
        name: "Shreya",
        role: "Moven Active",
    },
    {
        quote: "Pixie Webs captured the feel of our studio perfectly. Brides now find us online, browse our collections and reach out before they even visit.",
        name: "Aneesh Mangalath",
        role: "Ondezyn",
    },
    {
        quote: "They matched the energy of our gym exactly. The site is bold and quick, and sign-ups for our programs have gone up since it launched.",
        name: "Abhijith Krishnan",
        role: "Rogue Ninja Fight Club",
    },
    {
        quote: "As an exporter we needed to look credible to buyers abroad. The new site presents our products clearly and brings in genuine international enquiries.",
        name: "Rahul Chandran",
        role: "Zenvitaa Exports",
    },
    {
        quote: "The team understood our business without us having to over-explain. Our site now sets out our services clearly and looks every bit the global operation we are.",
        name: "Abhinav",
        role: "Sri Sai Shipping Agencies",
    },
    {
        quote: "Elegant, calm and just like walking into our spa. Clients love browsing our services online, and working with Pixie Webs was easy from start to finish.",
        name: "Prem Kollanoor",
        role: "Trishika Saloon & Wellness Spa",
    },
    {
        quote: "Our fragrance store feels premium from the very first click. Pixie Webs handled everything from design to launch and were always quick to respond.",
        name: "Basim Rasheed",
        role: "Boss Perfumes",
    },
    {
        quote: "Clear communication, sharp design and delivery right on time. Pixie Webs turned our idea into a platform our users find simple and trustworthy.",
        name: "Anshaan",
        role: "Curefully",
    },
]

/** a client's testimonial, by name */
export const testimonialBy = (name: string) => TESTIMONIALS.find((t) => t.name === name)
