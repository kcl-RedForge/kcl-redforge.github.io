import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with "_" are ignored, so _example.md files never show on the site.
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    code: z.string(),             // ERC, LUN
    name: z.string(),
    summary: z.string(),          // one line, shown under the name
    organiser: z.string(),
    location: z.string(),
    finals: z.string().optional(),      // competition dates, e.g. 6–8 July 2027
    website: z.string().url(),
    disciplines: z.array(z.string()),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    subteams: z.array(z.object({ team: z.string(), builds: z.string() })).default([]), // team = the members' "team" value
    image: z.string().optional(),       // path under public/, e.g. /images/rf-01-cad.jpg
    imageCaption: z.string().optional(),
    order: z.number(),
  }),
});

const team = defineCollection({
  loader: md('team'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    roleNote: z.string().optional(),    // secondary roles, shown smaller on the Team page only
    project: z.enum(['ERC', 'LUN', 'MCX', 'GEN']),
    team: z.union([z.string(), z.array(z.string())]).optional(), // sub-team(s), e.g. Mechatronics; "Leads" for project leads
    course: z.string().optional(),
    joined: z.string().optional(),      // application cycle, e.g. "Nov 25"
    bio: z.string().optional(),
    photo: z.string().optional(),       // path under public/, e.g. /images/team/jane.jpg (4:3, B&W)
    linkedin: z.string().url().optional(),
    github: z.string().url().optional(),
    x: z.string().url().optional(),
    order: z.number().default(100),
  }),
});

const sponsors = defineCollection({
  loader: md('sponsors'),
  schema: z.object({
    name: z.string(),
    tier: z.string(),                   // e.g. FOUNDING SPONSOR
    website: z.string().url().optional(),
    logo: z.string().optional(),        // path under public/, white or single-colour logo
    order: z.number().default(100),
  }),
});

const sections = defineCollection({
  loader: md('sections'),
  schema: z.object({ title: z.string() }),
});

export const collections = { projects, team, sponsors, sections };
