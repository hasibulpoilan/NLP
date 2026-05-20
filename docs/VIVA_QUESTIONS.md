# Viva Questions and Answers

1. **What is semantic similarity?**  
   It measures how closely two words are related in meaning.

2. **Why use WordNet here?**  
   WordNet provides lexical database relationships and synsets to estimate semantic closeness.

3. **What is cosine similarity?**  
   It measures the angle between two vectors to estimate similarity independent of magnitude.

4. **Why combine WordNet and cosine scores?**  
   Combining lexical and vector methods gives a more balanced similarity estimate.

5. **Why is cosine score sometimes null?**  
   If one or both words are missing in `vectors.json`, vector-based comparison is unavailable.

6. **How is MVC used in backend?**  
   Routes map endpoints, controllers manage requests, services execute NLP logic.

7. **How is error handling done?**  
   Validation errors return 400, unknown routes return 404, exceptions return 500.

8. **How is the UI responsive?**  
   Tailwind utility classes and responsive grid layouts adapt to screen sizes.

9. **How is dark/light mode implemented?**  
   Using `next-themes` and CSS variables switched by class-based theming.

10. **What are future improvements?**  
    Use real pre-trained embeddings, add caching, and persist analysis history in a database.
