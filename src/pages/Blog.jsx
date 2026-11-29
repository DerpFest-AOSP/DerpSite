import { Link } from 'react-router-dom'
import { formatPostDate, getSortedPosts } from '../data/blog'

const Blog = () => {
  const posts = getSortedPosts()
  const [featured, ...rest] = posts

  return (
    <div className="df-page">
        <header className="mb-14 md:mb-20">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-5">
            Blog
          </h1>
          <p className="text-lg md:text-xl text-[#a8b3bf] max-w-2xl leading-relaxed">
            Source releases, feature deep dives, and what we are shipping next.
          </p>
        </header>

        {featured && <FeaturedCard post={featured} />}

        {rest.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        )}
    </div>
  )
}

function FeaturedCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block df-panel overflow-hidden hover:border-[#33bbff]/50"
    >
      <CoverPhones post={post} size="featured" />

      <div className="p-6 md:p-10">
        <PostMeta date={post.date} readMinutes={post.readMinutes} author={post.author} />
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white group-hover:text-[#33bbff]">
          {post.title}
        </h2>
        <p className="mt-4 text-white/70 leading-relaxed text-lg max-w-3xl">{post.excerpt}</p>
        <span className="mt-8 inline-block text-[#33bbff] font-semibold">
          Read
        </span>
      </div>
    </Link>
  )
}

function ArticleCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col df-panel overflow-hidden hover:border-[#33bbff]/50"
    >
      <CoverPhones post={post} size="card" />
      <div className="p-6 flex flex-col flex-1">
        <PostMeta date={post.date} readMinutes={post.readMinutes} author={post.author} />
        <h3 className="mt-3 text-2xl font-semibold text-white">{post.title}</h3>
        <p className="mt-3 text-white/65 leading-relaxed flex-1">{post.excerpt}</p>
        <span className="mt-6 inline-block text-[#33bbff] font-medium">
          Read
        </span>
      </div>
    </Link>
  )
}

function CoverPhones({ post, size = 'featured' }) {
  const images = post.coverPair ?? [{ src: post.cover, alt: post.coverAlt }]
  const featured = size === 'featured'

  return (
    <div
      className={
        featured
          ? 'relative bg-black/40 min-h-[260px] md:min-h-[340px] flex items-end justify-center gap-3 md:gap-6 px-4 pt-10 pb-4 overflow-hidden'
          : 'relative bg-black/40 min-h-[220px] flex items-end justify-center gap-2 px-3 pt-8 pb-3 overflow-hidden'
      }
    >
      {images.map((image) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className={`relative z-10 rounded-xl border border-white/10 ${
            featured ? 'w-[42%] max-w-[220px]' : 'w-[44%] max-w-[150px]'
          }`}
          draggable="false"
        />
      ))}
    </div>
  )
}

function PostMeta({ date, readMinutes, author }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/50">
      {author && (
        <span className="inline-flex items-center gap-2 text-white/80">
          <img
            src={author.avatar}
            alt=""
            className="h-6 w-6 rounded-full object-cover ring-1 ring-white/20"
          />
          {author.name}
        </span>
      )}
      <span className="inline-flex items-center gap-1.5 text-[#8b98a5]">
        <CalendarIcon />
        {formatPostDate(date)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon />
        {readMinutes} min read
      </span>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

export default Blog
