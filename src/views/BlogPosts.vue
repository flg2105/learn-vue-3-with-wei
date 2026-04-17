<template>
    <div class="blog-posts-layout">
        <aside class="blog-post-list">
            <BlogPostsList></BlogPostsList>
        </aside>
        <main class="blog-post-content-with-sidebar">
            <router-view class="blog-post-content" v-slot="{Component, route}">
                <Transition  mode="out-in"
                enter-active-class="animate__animated animate__rotateInDownLeft animate__faster"
                leave-active-class="animate__animated animate__rotateOutUpRight animate__faster"
                >
                    <component :is="Component" :key="route.path"></component>
                </Transition>
            </router-view>
            <router-view name="sidebar"></router-view>
        </main>
    </div>
</template>

<script setup>
import BlogPostsList from '@/components/BlogPostsList.vue';

</script>

<style lang="scss" scoped>
.blog-posts-layout {
    display: flex;
    width: 100%;
    gap: 1rem;
    .blog-post-list {
        flex: 0 0 25%;
    }
    
    .blog-post-content-with-sidebar {
        display: flex;
        flex: 0 0 75%;
    }

    .blog-post-content {
        flex: 1;

    }

 

}
</style>