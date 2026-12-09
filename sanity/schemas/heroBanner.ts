import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'heroBanner',
  title: 'Hero Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Banner Title',
      type: 'string',
      description: 'Internal name and optional display heading for the banner.',
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: 'badgeText',
      title: 'Kicker Badge (optional)',
      type: 'string',
      description: 'Short label shown above the heading when overlay text is enabled (e.g. "New Launch").',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle (optional)',
      type: 'text',
      rows: 2,
      description: 'Short description shown when overlay text is enabled.',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button Label (optional)',
      type: 'string',
      description: 'Optional call-to-action text (e.g. "Explore Products").',
      validation: (Rule) => Rule.max(32),
    }),
    defineField({
      name: 'ctaHref',
      title: 'Button Link (optional)',
      type: 'string',
      description: 'Target URL path (e.g. "/products/").',
    }),
    defineField({
      name: 'desktopImage',
      title: 'Desktop Banner Image (1920×800 / 12:5)',
      type: 'image',
      description: 'Wide banner optimized for desktop and large screens.',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mobileImage',
      title: 'Mobile Banner Image (960×720 / 4:3)',
      type: 'image',
      description: 'Auto-resized or custom mobile banner for phones (<640px).',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Image Alt Text',
      type: 'string',
      description: 'Descriptive alt text for accessibility and SEO.',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'fitMode',
      title: 'Responsive Fit Mode',
      type: 'string',
      description: 'How the banner adapts across mobile, tablet, and desktop aspect ratios.',
      options: {
        list: [
          { title: 'Smart Auto-Adapt (recommended)', value: 'smart' },
          { title: 'Fill Frame (Focal Crop)', value: 'cover' },
          { title: 'Fit Entire Banner (Ambient Frame, No Cropping)', value: 'contain-ambient' },
        ],
      },
      initialValue: 'smart',
    }),
    defineField({
      name: 'showOverlayText',
      title: 'Show Text Overlay on Banner',
      type: 'boolean',
      description: 'Enable to render title, subtitle, and CTA button over the banner image.',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first in the banner showcase.',
      initialValue: 1,
    }),
    defineField({
      name: 'isPublished',
      title: 'Published',
      type: 'boolean',
      description: 'Only published banners appear on the homepage.',
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      order: 'displayOrder',
      published: 'isPublished',
      media: 'desktopImage',
    },
    prepare({ title, order, published, media }) {
      return {
        title: title || 'Untitled Banner',
        subtitle: `Order #${order ?? 1} · ${published !== false ? 'Published' : 'Draft'}`,
        media,
      };
    },
  },
});
