import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c}from"./app-Pe_bz6BN.js";var l=JSON.parse(`{"path":"/guide/cli.html","title":"CLI","lang":"en-GB","frontmatter":{},"git":{"updatedTime":1795958583000},"filePathRelative":"guide/cli.md"}`),u={name:`cli.md`};function d(c,l,u,d,f,p){let m=t(`RouteLink`);return s(),o(`div`,null,[l[3]||=n(`<h1 id="cli" tabindex="-1"><a class="header-anchor" href="#cli"><span>CLI</span></a></h1><p>To use this library directly in the command line, you need to install the <a href="https://github.com/dice-roller/cli/tree/v1.1.2" target="_blank" rel="noopener noreferrer">CLI library v1</a>.</p><h2 id="install" tabindex="-1"><a class="header-anchor" href="#install"><span>Install</span></a></h2><p>Install the v1 CLI globally. This major version uses RPG Dice Roller v5:</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;"><pre class="shiki shiki-themes github-light github-dark vp-code"><code class="language-bash"><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -g</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> @dice-roller/cli@1</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h2 id="usage" tabindex="-1"><a class="header-anchor" href="#usage"><span>Usage</span></a></h2><p>The help output below is from CLI v1. For v5 notation and examples, use this version of the documentation rather than the main documentation URL shown by the CLI.</p><h3 id="roll-some-dice" tabindex="-1"><a class="header-anchor" href="#roll-some-dice"><span>Roll some dice</span></a></h3><div class="language-" data-highlighter="shiki" data-ext="" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;"><pre class="shiki shiki-themes github-light github-dark vp-code"><code class="language-"><span class="line"><span>roller &lt;notation..&gt; [options]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Commands:</span></span>
<span class="line"><span>  roller roll &lt;notation..&gt;  roll the dice                              [default]</span></span>
<span class="line"><span>  roller play               play an interactive CLI dice game</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Positionals:</span></span>
<span class="line"><span>  notation  space separated list of notation to roll                    [string]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Options:</span></span>
<span class="line"><span>  -V, --version      Show version number                               [boolean]</span></span>
<span class="line"><span>      --help         Show help                                         [boolean]</span></span>
<span class="line"><span>  -s, --separator    String to separate dice rolls      [string] [default: &quot;; &quot;]</span></span>
<span class="line"><span>  -e, --engine       The RNG engine to use                              [string]</span></span>
<span class="line"><span>      --seed         The RNG engine seed                                [number]</span></span>
<span class="line"><span>  -f, --format       The output format              [string] [default: &quot;string&quot;]</span></span>
<span class="line"><span>      --result-only  Only return the roll result, without the notation or dice</span></span>
<span class="line"><span>                     rolled                           [boolean] [default: false]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Examples:</span></span>
<span class="line"><span>  roller 4d6     roll a 6 sided die 4 times</span></span>
<span class="line"><span>  roller 2d10+7  roll a 10 sided die 2 times and add 7</span></span>
<span class="line"><span>  roller play    start the interactive CLI dice game</span></span>
<span class="line"><span></span></span>
<span class="line"><span>For more information visit https://dice-roller.github.io/documentation</span></span></code></pre></div><h3 id="play-a-game" tabindex="-1"><a class="header-anchor" href="#play-a-game"><span>Play a game</span></a></h3><div class="language-" data-highlighter="shiki" data-ext="" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;"><pre class="shiki shiki-themes github-light github-dark vp-code"><code class="language-"><span class="line"><span>roller play</span></span>
<span class="line"><span></span></span>
<span class="line"><span>play an interactive CLI dice game</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Options:</span></span>
<span class="line"><span>  -V, --version  Show version number                                   [boolean]</span></span>
<span class="line"><span>      --help     Show help                                             [boolean]</span></span>
<span class="line"><span>      --players  The name of a player                                    [array]</span></span>
<span class="line"><span>      --count    The number of players                                  [number]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>For more information visit https://dice-roller.github.io/documentation</span></span></code></pre></div><h2 id="examples" tabindex="-1"><a class="header-anchor" href="#examples"><span>Examples</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;"><pre class="shiki shiki-themes github-light github-dark vp-code"><code class="language-bash"><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Roll a 6 sided die 4 times</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 4d6</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Roll a series of dice</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 2d10</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 7d%</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 5dF</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Notation with spaces must be surrounded with quotes</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;4d6 # roll description&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Use the MersenneTwister19937 engine (\`seed\` is not required)</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 4d6</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -e=MersenneTwister19937</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --seed=415</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Return just the result rolled</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 2d20</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --result-only</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Output the result in base64 encoding</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 6d8</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">*</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">4</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -f=BASE_64</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Start the interactive dice game</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> play</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Start the game with 4 players</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> play</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --count=4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Start the game with 2 players called Barbara and Ian</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> play</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --players=Barbara</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> Ian</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Start the game with two players, but only name the first one</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">roller</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> play</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --count=2</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --players=Susan</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,13),i(`p`,null,[l[1]||=e(`You can use all the `,-1),a(m,{to:`/guide/notation/`},{default:r(()=>[...l[0]||=[e(`notation`,-1)]]),_:1}),l[2]||=e(` in the CLI.`,-1)])])}var f=c(u,[[`render`,d]]);export{l as _pageData,f as default};