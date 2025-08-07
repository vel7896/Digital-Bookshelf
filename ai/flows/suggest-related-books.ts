'use server';

/**
 * @fileOverview This file implements the Genkit flow for suggesting related books based on a given book's title and author.
 *
 * - suggestRelatedBooks - The function to call to get related book suggestions.
 * - SuggestRelatedBooksInput - The input type for the suggestRelatedBooks function.
 * - SuggestRelatedBooksOutput - The output type for the suggestRelatedBooks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedBooksInputSchema = z.object({
  title: z.string().describe('The title of the book.'),
  author: z.string().describe('The author of the book.'),
});
export type SuggestRelatedBooksInput = z.infer<typeof SuggestRelatedBooksInputSchema>;

const SuggestRelatedBooksOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of related book suggestions.'),
});
export type SuggestRelatedBooksOutput = z.infer<typeof SuggestRelatedBooksOutputSchema>;

export async function suggestRelatedBooks(input: SuggestRelatedBooksInput): Promise<SuggestRelatedBooksOutput> {
  return suggestRelatedBooksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedBooksPrompt',
  input: {schema: SuggestRelatedBooksInputSchema},
  output: {schema: SuggestRelatedBooksOutputSchema},
  prompt: `You are a book recommendation expert. Given the title and author of a book, you will suggest other related books that the user might enjoy.\n\nTitle: {{{title}}}\nAuthor: {{{author}}}\n\nSuggestions:`,
});

const suggestRelatedBooksFlow = ai.defineFlow(
  {
    name: 'suggestRelatedBooksFlow',
    inputSchema: SuggestRelatedBooksInputSchema,
    outputSchema: SuggestRelatedBooksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
