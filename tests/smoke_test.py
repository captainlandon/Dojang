"""Browser smoke test: every route renders without script errors, and
saved progress written under the original 'dj_' localStorage keys survives.
Run: python3 tests/smoke_test.py   (needs: pip install playwright && playwright install chromium)"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

DIST = pathlib.Path(__file__).resolve().parent.parent / "dist" / "index.html"
ROUTES = ["menu", "dojang", "tracks", "cycle", "evidence", "stoa", "home", "patterns", "pattern-chon-ji", "pattern-dan-gun",
          "pattern-yul-gok", "watch", "glossary", "techniques", "philosophy", "path", "train", "quiz", "rules", "about"]
EXPECT = {"menu": "All sections", "stoa": "Practical philosophy", "dojang": "become", "tracks": "Tracks", "cycle": "agency cycle", "evidence": "Evidence", "home": "focus",
          "patterns": "Patterns", "pattern-chon-ji": "Chon-Ji", "pattern-dan-gun": "Dan-Gun", "pattern-yul-gok": "Yul-Gok",
          "watch": "Watch", "glossary": "Terms", "techniques": "Technique", "philosophy": "Philosophy", "path": "Belt path",
          "train": "Train", "quiz": "Quiz", "rules": "Rules", "about": "History"}
LEGACY = {"dj_belt": "3", "dj_learned": '{"chon-ji":true}', "dj_reps": '{"chon-ji":7}',
          "dj_terms": '{"Hana":true}', "dj_streak": '{"days":[]}'}

async def main():
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto(DIST.as_uri())
        await pg.evaluate("kv => { for (const [k,v] of Object.entries(kv)) localStorage.setItem(k,v) }", LEGACY)
        await pg.reload()
        for r in ROUTES:
            await pg.evaluate(f"location.hash = '{r}'"); await pg.wait_for_timeout(120)
            h1 = await pg.evaluate("(document.querySelector('#main h1')||{}).innerText||''")
            want = EXPECT.get(r)
            if not h1.strip(): fails.append(f"#{r}: no heading rendered")
            elif want and want not in h1: fails.append(f"#{r}: expected heading containing {want!r}, got {h1!r} (route fell through?)")
        # progress preserved
        await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(150)
        txt = await pg.inner_text("#main")
        if "7th Gup" not in txt: fails.append("saved belt (dj_belt=3 → 7th Gup) not restored")
        await pg.evaluate("location.hash='pattern-chon-ji'"); await pg.wait_for_timeout(150)
        if (await pg.inner_text("#repn")).strip() != "7": fails.append("saved reps for Chon-Ji not restored")
        # step player advances
        await pg.evaluate("go(1); go(1)")
        if "2" not in await pg.inner_text("#stepnow .stepnum"): fails.append("step player did not advance")
        # journal entry persists across a reload, under a new dj_ key
        await pg.evaluate("location.hash='stoa'"); await pg.wait_for_timeout(150)
        await pg.fill("#jtext", "Tested the impression before reacting.")
        await pg.click("text=Save today's entry"); await pg.reload(); await pg.wait_for_timeout(200)
        if "Tested the impression" not in await pg.input_value("#jtext"): fails.append("journal entry did not persist")
        if not await pg.evaluate("!!localStorage.getItem('dj_journal')"): fails.append("journal not stored under dj_journal")
        # Stoic parallels appear on the Taekwon-Do philosophy page for all five tenets
        await pg.evaluate("location.hash='philosophy'"); await pg.wait_for_timeout(150)
        txt = await pg.inner_text("#main")
        if "Stoic parallels" not in txt or txt.count("tr. ") < 5: fails.append("Stoic parallels missing on #philosophy")
        # desktop sidebar scrolls on a short window and its last link can be reached
        await pg.set_viewport_size({"width": 1280, "height": 560}); await pg.wait_for_timeout(100)
        side = await pg.evaluate("""() => { const n=document.querySelector('nav.side'); n.scrollTop=n.scrollHeight;
            const last=[...n.querySelectorAll('a.nav-a')].pop().getBoundingClientRect();
            return {overflow:getComputedStyle(n).overflowY, scrolls:n.scrollHeight>n.clientHeight, lastVisible: last.bottom<=innerHeight && last.top>=0}; }""")
        if side["overflow"] not in ("auto", "scroll"): fails.append(f"sidebar does not scroll (overflow-y: {side['overflow']})")
        if not side["lastVisible"]: fails.append("last sidebar link cannot be scrolled into view")
        # mobile: every section is reachable through the bottom bar's More menu
        await pg.set_viewport_size({"width": 390, "height": 844}); await pg.evaluate("location.hash='dojang'"); await pg.wait_for_timeout(150)
        if await pg.locator("#bottom a[href='#menu']").count() == 0:
            fails.append("mobile bottom bar has no More link")
        else:
            await pg.click("#bottom a[href='#menu']"); await pg.wait_for_timeout(150)
            links = await pg.evaluate("[...document.querySelectorAll('#main a.card')].map(a=>a.getAttribute('href'))")
            missing = [r for r in ROUTES if not r.startswith("pattern-") and r != "menu" and "#"+r not in links]
            if missing: fails.append(f"More menu is missing: {missing}")
        await pg.set_viewport_size({"width": 1280, "height": 800})
        # default route is the hub
        await pg.evaluate("history.replaceState(null,'',location.pathname); route()"); await pg.wait_for_timeout(100)
        if "For all that you may become" not in await pg.inner_text("#main"): fails.append("no-hash start view is not the Dojang hub")
        fails += [f"script error: {e}" for e in errors]
        await b.close()
    for f in fails: print("FAIL", f)
    print(f"{len(ROUTES)} routes checked; {'all passed' if not fails else str(len(fails)) + ' failure(s)'}")
    sys.exit(1 if fails else 0)

asyncio.run(main())
