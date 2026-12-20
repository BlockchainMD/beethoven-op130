# Who carries the motion?

*The violin parts in Beethoven’s two finales for Op. 130*  
First public edition · 20 December 2026 · Project initiated by **Jonathan S. Rouwhorst**

[Read the nine-page research note](Beethoven_Op130_Research_Note.pdf) · [Download the replication archive](https://github.com/BlockchainMD/beethoven-op130/raw/refs/heads/main/Beethoven_Op130_Replication.zip)

An independent, exploratory research note. AI assistants searched the literature, designed and performed the analysis, wrote the paper and code, and simulated critical review. There has been no human scholarly peer review.

## A different balance between the violins

Which violin plays more notes in Beethoven’s B-flat major quartet? It depends on which finale the players choose. With the *Große Fuge* as the sixth movement, the second violin begins **321 more notes** than the first across the quartet. With the later *Allegro*, the first violin begins **432 more**. These figures count a chord played by one musician as one start.

To locate that reversal, take just the moments in each finale when exactly one violin begins a note. Now look at what the viola does at the same instant. The cello can do anything.

| Viola part | First violin’s share in the *Große Fuge* | First violin’s share in the *Allegro* |
|---|---:|---:|
| Holds a note or rests | 516 / 1,254 (41.1%) | 571 / 662 (86.3%) |
| Begins a note | 400 / 897 (44.6%) | 183 / 412 (44.4%) |

The large shift occurs when the viola holds or rests. It persists when the comparison is limited to bars in 2/4. The near equality in the second row disappears under that restriction.

## Listen to the handoff

[Große Fuge, bars 493–500](music0.mp3) · [Große Fuge, bars 501–508](music1.mp3) · [Allegro, bars 329–336](music2.mp3)

The second violin plays all 64 sixteenths in the first clip. In bar 501 the first violin takes over the running figure. In the *Allegro* example, listen for the first violin moving below the second violin’s highest pitch. These are synthesized excerpts at a common study tempo of 80 quarter notes per minute.

![Große Fuge, bars 499–504. The moving line passes from the second violin to the first in bar 501.](example1.png)

Who plays most of the separate starts and how often the players trade them are different questions. Within each bar, pair successive starts made by just one violin, regardless of the viola. The player changes in 28.4% of pairs across the fugue and 5.1% in the *Allegro*. In the fugue’s 2/4 bars alone, that rate falls to 4.6%.

A further check concerns shorthand for repeated notes. Expanding seventeen signs in seven bars changes a local result in two fugatos from 16 of 28 starts by the first violin against three continuing parts to 0 of 12. The larger difference between the finales survives.

## Context and replication

[Rachel Stroud](https://doi.org/10.17863/CAM.65136) identified Op. 130 as an exception in her comparison of the late quartets, counting the fugue separately. This study tests how that observation depends on the choice of ending and examines passages discussed by [Megan Ross](https://riviste.paviauniversitypress.it/index.php/phi/article/download/2016/2149). The counts describe written parts in specified digital scores. They cannot establish Beethoven’s intentions or which line listeners perceive as the melody. The study makes no claim of priority.

Unzip the archive, open the Op130 directory and follow its README. The main calculation runs offline using Python 3.10 or later and the standard library. The archive includes the reduced data, source revisions, checks, tables and instructions for rebuilding from the digital scores.

The score excerpts and listening examples use the [OpenScore String Quartet Corpus](https://github.com/OpenScore/StringQuartets) (CC0). The reduced [Annotated Beethoven Corpus](https://github.com/DCMLab/ABC) data and associated figure are adapted under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The paper and archive document the separate music21 comparison and full credits.
