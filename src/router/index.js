import { createRouter, createWebHistory } from "vue-router";
import Home from '@/views/Home.vue'
import BlogPosts from '@/views/BlogPosts.vue'
import BlogPost from '@/views/BlogPost.vue'
import About from '@/views/About.vue'
import BlogPostsGreeting from "@/views/BlogPostsGreeting.vue";
import Ads from "@/views/Ads.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name:'home', component: Home},
        {path: '/blogPosts', name:'blogPosts', component: BlogPosts,
            redirect: {name: 'blogPostsGreeting'},
            children: [
                {path: '', name: 'blogPostsGreeting', compoent: BlogPostsGreeting},
                {path: '/blogPosts/:id(\\d+)', name:'blogPost', components: {
                    default: BlogPost,
                    sidebar: Ads, 
                }, },
        ]},
        {path: '/about', name:'about', component: About}
        ,
        {path : '/:pathMatch(.*)*',
        name : 'notFound',
        compoent: NotFound,
    },
    ],
})

export default router