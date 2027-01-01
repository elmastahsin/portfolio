"use client";

import React, { useEffect, useState } from "react";
import Section from "../ui/Section";
import { translations } from "@/data/profile";
import { BlogPost, initialBlogs, isPublished, localizePost } from "@/data/blogs";
import { useLanguage } from "@/components/LanguageContext";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs.filter(isPublished));
  const { language } = useLanguage();
  const tSections = translations[language].sections;

  useEffect(() => {
    // 1. Fetch from database API
    fetch("/api/blogs")
      .then((res) => {
        if (!res.ok) throw new Error("Database fetch returned status " + res.status);
        return res.json();
      })
      .then((data: BlogPost[]) => {
        if (data && data.length > 0) {
          setBlogs(data);
        } else {
          loadFallback();
        }
      })
      .catch((err) => {
        console.warn("Could not fetch blogs from database, checking local fallback.", err);
        loadFallback();
      });

    function loadFallback() {
      const customBlogsStr = localStorage.getItem("custom_blogs");
      if (customBlogsStr) {
        try {
          const customBlogs = JSON.parse(customBlogsStr) as BlogPost[];
          setBlogs([...customBlogs, ...initialBlogs.filter(isPublished)]);
        } catch (err) {
          console.error("Failed to parse custom blogs", err);
        }
      }
    }
  }, []);

  if (!blogs || blogs.length === 0) {
    return null;
  }

  return (
    <Section id="blog" title={tSections.blogTitle}>
      <ol className="entries">
        {blogs.map((original) => localizePost(original, language)).map((post) => (
          <li key={post.slug}>
            <div>
              <p className="quiet">{post.date}</p>
              <p className="quiet">{post.readTime}</p>
            </div>
            <div>
              <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
              <p>{post.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
