import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import Image from "next/image"
import getPortfolioPosts from "@/lib/stories/get-portfolio-posts"
import Link from "next/link";



export default async function Portfolio() {
    const posts = await getPortfolioPosts();
    return (
        <section id="portfolio" className="flex flex-col px-4 py-8 gap-6 items-center w-full">
            <h2 className="text-3xl font-bold text-foreground mb-8">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-8xl">
                {posts.map((post: any) => ( 
                        <Card key={post.id} className='max-w-md pt-0'>
      <CardContent className='px-0'>
       <Image
          src={post._embedded['wp:featuredmedia'][0].source_url}
            alt={post.title.rendered}
            width={600}
            height={400}
          className='rounded-t-xl w-full h-48 object-cover'
        />
      </CardContent>
      <CardHeader>
        <CardTitle>{post.title.rendered}</CardTitle>
        <CardDescription>Hi</CardDescription>
      </CardHeader>
      <CardFooter className='gap-3 max-sm:flex-col max-sm:items-stretch'>
        <Link href={`/projects/${post.id}`}><Button>Explore</Button></Link>
        <Link href={`${post.acf.live_url}`}><Button variant={'outline'}>Demo</Button></Link>
      </CardFooter>
    </Card>

                            
                ))}
            </div>
        </section>
    )
}

