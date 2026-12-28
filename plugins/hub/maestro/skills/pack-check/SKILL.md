---
name: pack-check
description: "Checks that every file of one project or launch says the same name, link and numbers, and flags any other link. Use for: افحص ملفات المشروع, هل كل الملفات متطابقة, الرابط صح في كل مكان, pack check, consistency check."
---

# Pack check

1. Call `maestro_brief` with action `read`. If there is no brief, ask for the facts that must match (name, link, numbers) and save them with action `save`.
2. Call `maestro_pack_check`.
3. Report in `${user_config.reply_language}`: passed or not, then each file with the missing facts and the stray links, in a short table.
4. Offer to fix the files. Fix only after his yes, then run the check again.

Files are read from the output folder `${user_config.output_folder}` inside the project.
