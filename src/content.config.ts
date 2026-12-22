// The shape of the repeated content in src/content/. The build stops if a file is missing a field,
// has an empty one, names an icon that is not in the icon set, or carries a field not listed here.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { icons, type IconName } from './components/ui/icons';

const text = z.string().trim().min(1);
const icon = z.enum(Object.keys(icons) as [IconName, ...IconName[]]);
const order = z.number().int().positive();

// One file per industry. The file name is the short name used in links: banking.yaml opens at /industries#banking.
const industries = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/industries' }),
  schema: z.strictObject({
    name: text,
    /** Position in the list, starting at 1. */
    order,
    icon,
    /** The short line under the name in the list. */
    summary: text,
    /** The sentence that opens the panel. */
    intro: text,
    /** "Value we help you prove". */
    measures: z.array(text).min(1),
    /** "Experience we bring". */
    experience: text,
    /** "Processes we redesign with AI". */
    processes: z.array(z.strictObject({ name: text, description: text })).min(1),
  }),
});

// One file per card in "And the processes every enterprise runs".
const functions = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/functions' }),
  schema: z.strictObject({
    name: text,
    order,
    icon,
    description: text,
    processes: z.array(text).min(1),
  }),
});

export const collections = { industries, functions };
