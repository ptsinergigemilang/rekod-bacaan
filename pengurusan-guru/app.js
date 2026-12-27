(()=>{var cE=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var BE=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},eb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},dE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,p=(o&15)<<2|l>>6,E=l&63;c||(E=64,a||(p=64)),n.push(t[h],t[d],t[p],t[E])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(BE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):eb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new PB;let p=i<<2|o>>4;if(n.push(p),l!==64){let E=o<<4&240|l>>2;if(n.push(E),d!==64){let g=l<<6&192|d;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},PB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},tb=function(r){let e=BE(r);return dE.encodeByteArray(e,!0)},OB=function(r){return tb(r).replace(/\./g,"")},dc=function(r){try{return dE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nb=()=>kB().__FIREBASE_DEFAULTS__,rb=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},sb=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ib=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,lE=new Set;function SB(r){lE.has(r)||(lE.add(r),console.warn(`[@firebase/util] ${r}`))}function ab(r){if(typeof r!="string")return!1;let e=ib.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function ob(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(SB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!sb.test(t))SB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];ab(s)||(SB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var ub=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&dc(r[1]);return e?ob(JSON.parse(e)):void 0},fc=()=>{try{return cE()||nb()||rb()||ub()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},fE=r=>fc()?.emulatorHosts?.[r];var xB=()=>fc()?.config,FB=r=>fc()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Si=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function pE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ze())}function gE(){let r=fc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function mE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function CE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function EE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function _E(){let r=ze();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function LB(){return!gE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function VB(){return!gE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function pc(){try{return typeof indexedDB=="object"}catch{return!1}}function yE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cb="FirebaseError",Vt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=cb,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,$n.prototype.create)}},$n=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?lb(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new Vt(s,o,n)}};function lb(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function fn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(hE(i)&&hE(a)){if(!fn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function hE(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ri(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Pi(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ni(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DE(r,e){let t=new NB(r,e);return t.subscribe.bind(t)}var NB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");hb(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=RB),s.error===void 0&&(s.error=RB),s.complete===void 0&&(s.complete=RB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function hb(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function RB(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TP=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function je(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ds(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function gc(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fs="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MB=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Si;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(db(e))try{this.getOrInitializeService({instanceIdentifier:fs})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=fs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=fs){return this.instances.has(e)}getOptions(e=fs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Bb(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=fs){return this.component?this.component.multipleInstances?e:fs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Bb(r){return r===fs?void 0:r}function db(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new MB(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var IE;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(IE||(IE={}));var TE;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(TE||(TE={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fb=[],Ie;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Ie||(Ie={}));var pb={debug:Ie.DEBUG,verbose:Ie.VERBOSE,info:Ie.INFO,warn:Ie.WARN,error:Ie.ERROR,silent:Ie.SILENT},gb=Ie.INFO,mb={[Ie.DEBUG]:"log",[Ie.VERBOSE]:"log",[Ie.INFO]:"info",[Ie.WARN]:"warn",[Ie.ERROR]:"error"},Cb=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=mb[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Dr=class{constructor(e){this.name=e,this._logLevel=gb,this._logHandler=Cb,this._userLogHandler=null,fb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?pb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ie.DEBUG,...e),this._logHandler(this,Ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ie.VERBOSE,...e),this._logHandler(this,Ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ie.INFO,...e),this._logHandler(this,Ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ie.WARN,...e),this._logHandler(this,Ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ie.ERROR,...e),this._logHandler(this,Ie.ERROR,...e)}};var Eb=(r,e)=>e.some(t=>r instanceof t),bE,AE;function _b(){return bE||(bE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function yb(){return AE||(AE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var vE=new WeakMap,UB=new WeakMap,SE=new WeakMap,GB=new WeakMap,jB=new WeakMap;function wb(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(bn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&vE.set(t,r)}).catch(()=>{}),jB.set(e,r),e}function Db(r){if(UB.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});UB.set(r,e)}var HB={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return UB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||SE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return bn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function RE(r){HB=r(HB)}function Ib(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Cc(this),e,...t);return SE.set(n,e.sort?e.sort():[e]),bn(n)}:yb().includes(r)?function(...e){return r.apply(Cc(this),e),bn(vE.get(this))}:function(...e){return bn(r.apply(Cc(this),e))}}function Tb(r){return typeof r=="function"?Ib(r):(r instanceof IDBTransaction&&Db(r),Eb(r,_b())?new Proxy(r,HB):r)}function bn(r){if(r instanceof IDBRequest)return wb(r);if(GB.has(r))return GB.get(r);let e=Tb(r);return e!==r&&(GB.set(r,e),jB.set(e,r)),e}var Cc=r=>jB.get(r);function NE(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=bn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(bn(a.result),c.oldVersion,c.newVersion,bn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var bb=["get","getKey","getAll","getAllKeys","count"],Ab=["put","add","delete","clear"],qB=new Map;function PE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(qB.get(e))return qB.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=Ab.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||bb.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return qB.set(e,i),i}RE(r=>({...r,get:(e,t,n)=>PE(e,t)||r.get(e,t,n),has:(e,t)=>!!PE(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $B=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(vb(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function vb(r){return r.getComponent()?.type==="VERSION"}var JB="@firebase/app",OE="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var An=new Dr("@firebase/app"),Sb="@firebase/app-compat",Rb="@firebase/analytics-compat",Pb="@firebase/analytics",Nb="@firebase/app-check-compat",Ob="@firebase/app-check",kb="@firebase/auth",xb="@firebase/auth-compat",Fb="@firebase/crashlytics",Lb="@firebase/database",Vb="@firebase/data-connect",Mb="@firebase/database-compat",Gb="@firebase/functions",Ub="@firebase/functions-compat",Hb="@firebase/installations",jb="@firebase/installations-compat",qb="@firebase/messaging",Kb="@firebase/messaging-compat",$b="@firebase/performance",Jb="@firebase/performance-compat",zb="@firebase/remote-config",Wb="@firebase/remote-config-compat",Qb="@firebase/storage",Yb="@firebase/storage-compat",Xb="@firebase/firestore",Zb="@firebase/ai",e0="@firebase/firestore-compat",t0="firebase",n0="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _c="[DEFAULT]",r0={[JB]:"fire-core",[Sb]:"fire-core-compat",[Pb]:"fire-analytics",[Rb]:"fire-analytics-compat",[Ob]:"fire-app-check",[Nb]:"fire-app-check-compat",[kb]:"fire-auth",[xb]:"fire-auth-compat",[Fb]:"fire-cls",[Lb]:"fire-rtdb",[Vb]:"fire-data-connect",[Mb]:"fire-rtdb-compat",[Gb]:"fire-fn",[Ub]:"fire-fn-compat",[Hb]:"fire-iid",[jb]:"fire-iid-compat",[qb]:"fire-fcm",[Kb]:"fire-fcm-compat",[$b]:"fire-perf",[Jb]:"fire-perf-compat",[zb]:"fire-rc",[Wb]:"fire-rc-compat",[Qb]:"fire-gcs",[Yb]:"fire-gcs-compat",[Xb]:"fire-fst",[e0]:"fire-fst-compat",[Zb]:"fire-vertex","fire-js":"fire-js",[t0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yc=new Map,s0=new Map,zB=new Map;function kE(r,e){try{r.container.addComponent(e)}catch(t){An.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Ir(r){let e=r.name;if(zB.has(e))return An.debug(`There were multiple attempts to register component ${e}.`),!1;zB.set(e,r);for(let t of yc.values())kE(t,r);for(let t of s0.values())kE(t,r);return!0}function Oi(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function VE(r,e,t=_c){Oi(r,e).clearInstance(t)}function zt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var i0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Jn=new $n("app","Firebase",i0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WB=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new nn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Jn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tr=n0;function ZB(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:_c,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Jn.create("bad-app-name",{appName:String(s)});if(t||(t=xB()),!t)throw Jn.create("no-options");let i=yc.get(s);if(i)if(fn(t,i.options)){if(fn(n,i.config))return i;throw Jn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Jn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new mc(s);for(let c of zB.values())a.addComponent(c);let o=new WB(t,n,a);return yc.set(s,o),o}function ed(r=_c){let e=yc.get(r);if(!e&&r===_c&&xB())return ZB();if(!e)throw Jn.create("no-app",{appName:r});return e}function pn(r,e,t){let n=r0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),An.warn(a.join(" "));return}Ir(new nn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var a0="firebase-heartbeat-database",o0=1,lo="firebase-heartbeat-store",KB=null;function ME(){return KB||(KB=NE(a0,o0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(lo)}catch(t){console.warn(t)}}}}).catch(r=>{throw Jn.create("idb-open",{originalErrorMessage:r.message})})),KB}async function u0(r){try{let t=(await ME()).transaction(lo),n=await t.objectStore(lo).get(GE(r));return await t.done,n}catch(e){if(e instanceof Vt)An.warn(e.message);else{let t=Jn.create("idb-get",{originalErrorMessage:e?.message});An.warn(t.message)}}}async function xE(r,e){try{let n=(await ME()).transaction(lo,"readwrite");await n.objectStore(lo).put(e,GE(r)),await n.done}catch(t){if(t instanceof Vt)An.warn(t.message);else{let n=Jn.create("idb-set",{originalErrorMessage:t?.message});An.warn(n.message)}}}function GE(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var c0=1024,l0=30,QB=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new YB(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=FE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>l0){let s=B0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){An.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=FE(),{heartbeatsToSend:t,unsentEntries:n}=h0(this._heartbeatsCache.heartbeats),s=OB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return An.warn(e),""}}};function FE(){return new Date().toISOString().substring(0,10)}function h0(r,e=c0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),LE(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),LE(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var YB=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return pc()?yE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await u0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return xE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return xE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function LE(r){return OB(JSON.stringify({version:2,heartbeats:r})).length}function B0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function d0(r){Ir(new nn("platform-logger",e=>new $B(e),"PRIVATE")),Ir(new nn("heartbeat",e=>new QB(e),"PRIVATE")),pn(JB,OE,r),pn(JB,OE,"esm2020"),pn("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XB="firebase-js-sdk-policy",f0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Ec,UE=!1;function HE(r){if(!f0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function p0(){if(Ec===void 0){Ec=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Ec=r.createPolicy(XB,{createScriptURL:HE})}catch{UE=!0}}return Ec}function jE(r,e){HE(e);let t=p0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw UE&&An.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${XB}" Trusted Types policy. To fix this, add "${XB}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */d0("");var g0="firebase",m0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pn(g0,m0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function l_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var h_=l_,B_=new $n("auth","Firebase",l_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vc=new Dr("@firebase/auth");function fo(r,...e){vc.logLevel<=Ie.WARN&&vc.warn(`Auth (${Tr}): ${r}`,...e)}function Dc(r,...e){vc.logLevel<=Ie.ERROR&&vc.error(`Auth (${Tr}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gn(r,...e){throw Id(r,...e)}function rn(r,...e){return Id(r,...e)}function _o(r,e,t){let n={...h_(),[e]:t};return new $n("auth","Firebase",n).create(e,{appName:r.name})}function ps(r){return _o(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function C0(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&gn(r,"argument-error"),_o(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Id(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return B_.create(r,...e)}function he(r,e,...t){if(!r)throw Id(e,...t)}function vn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Dc(e),new Error(e)}function gs(r,e){r||vn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function od(){return typeof self<"u"&&self.location?.href||""}function E0(){return qE()==="http:"||qE()==="https:"}function qE(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(E0()||CE()||"connection"in navigator)?navigator.onLine:!0}function y0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ms=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,gs(t>e,"Short delay should be less than long delay!"),this.isMobile=pE()||EE()}get(){return _0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Td(r,e){gs(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;vn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;vn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;vn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var w0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var D0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],I0=new ms(3e4,6e4),d_=new WeakMap;function T0(r){return r instanceof Vt?d_.get(r):void 0}function lt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function bt(r,e,t,n,s={}){return f_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=Ri({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return mE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&ds(r.emulatorConfig.host)&&(l.credentials="include"),Sc.fetch()(await p_(r,r.config.apiHost,t,o),l)})}async function f_(r,e,t){r._canInitEmulator=!1;let n={...w0,...e};try{let s=new ud(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Bo(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=Bo(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=Bo(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=Bo(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?_o(r,d,l):rn(r,d)}throw i.ok||d_.set(h,i.status),h}}catch(s){if(s instanceof Vt)throw s;gn(r,"network-request-failed",{message:String(s)})}}async function Ds(r,e,t,n,s={}){let i=await bt(r,e,t,n,s);return"mfaPendingCredential"in i&&gn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function p_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?Td(r.config,s):`${r.config.apiScheme}://${s}`;return D0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function b0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var ud=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(rn(this.auth,"network-request-failed")),I0.get())})}};function Bo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=rn(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KE(r){return r!==void 0&&r.enterprise!==void 0}var Rc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return b0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function g_(r,e){return bt(r,"GET","/v2/recaptchaConfig",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function A0(r,e){return bt(r,"POST","/v1/accounts:delete",e)}async function Pc(r,e){return bt(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function po(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function m_(r,e=!1){let t=je(r),n=await t.getIdToken(e),s=bd(n);he(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:po(td(s.auth_time)),issuedAtTime:po(td(s.iat)),expirationTime:po(td(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function td(r){return Number(r)*1e3}function bd(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Dc("JWT malformed, contained fewer than 3 sections"),null;try{let s=dc(t);return s?JSON.parse(s):(Dc("Failed to decode base64 JWT payload"),null)}catch(s){return Dc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function $E(r){let e=bd(r);return he(e,"internal-error"),he(typeof e.exp<"u","internal-error"),he(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yo(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Ad(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Ad(r){return r instanceof Vt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Ad(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=T0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=po(this.lastLoginAt),this.creationTime=po(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nc(r){let e=r.auth,t=await r.getIdToken(),n=await yo(r,Pc(e,{idToken:t}));he(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?E_(s.providerUserInfo):[],a=v0(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new wo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function C_(r){let e=je(r);await Nc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function v0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function E_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S0(r,e){let t=await f_(r,{},async()=>{let n=Ri({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await p_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&ds(r.emulatorConfig.host)&&(c.credentials="include"),Sc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function R0(r,e){return bt(r,"POST","/v2/accounts:revokeToken",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){he(e.idToken,"internal-error"),he(typeof e.idToken<"u","internal-error"),he(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):$E(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){he(e.length!==0,"internal-error");let t=$E(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(he(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await S0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(he(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(he(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(he(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return vn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function br(r,e){he(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var zn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new cd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new wo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await yo(this,this.stsTokenManager.getToken(this.auth,e));if(he(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){fo(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return m_(this,e)}reload(){return C_(this)}_assign(e){this!==e&&(he(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){he(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Nc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(zt(this.auth.app))return Promise.reject(ps(this.auth));let e=await this.getIdToken();return await yo(this,A0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:p,isAnonymous:E,providerData:g,stsTokenManager:N}=t;he(d&&N,e,"internal-error");let L=go.fromJSON(this.name,N);he(typeof d=="string",e,"internal-error"),br(n,e.name),br(s,e.name),he(typeof p=="boolean",e,"internal-error"),he(typeof E=="boolean",e,"internal-error"),br(i,e.name),br(a,e.name),br(o,e.name),br(c,e.name),br(l,e.name),br(h,e.name);let z=new r({uid:d,auth:e,email:s,emailVerified:p,displayName:n,isAnonymous:E,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:L,createdAt:l,lastLoginAt:h});return g&&Array.isArray(g)&&(z.providerData=g.map(ee=>({...ee}))),c&&(z._redirectEventId=c),z}static async _fromIdTokenResponse(e,t,n=!1){let s=new go;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Nc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];he(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?E_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new go;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new wo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JE=new Map;function Wn(r){gs(r instanceof Function,"Expected a class definition");let e=JE.get(r);return e?(gs(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,JE.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Oc.type="NONE";var ld=Oc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ic(r,e,t){return`firebase:${r}:${e}:${t}`}var mo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Ic(this.userKey,i.apiKey,a),this.fullPersistenceKey=Ic("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:zn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Pc(this.auth,{idToken:e}).catch(()=>{});return t?zn._fromGetAccountInfoResponse(this.auth,t,e):null}return zn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Wn(ld),e,n);let s=Ic(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let g of t){let N=null;try{N=await g._get(s)}catch{o.add(g);continue}if(N)try{let L;if(typeof N=="string"){let z=await Pc(e,{idToken:N}).catch(()=>{});if(!z)break;L=await zn._fromGetAccountInfoResponse(e,z,N)}else L=zn._fromJSON(e,N);i=L,a=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:N,timedOut:L}=await g._probeAvailability();if(N)return g;L&&(o.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),h=l[0]||Wn(ld),d=null;a&&i&&(a!==h&&(d=i),h=a);let p=c.has(h)?i:null,E=l.filter(g=>g._shouldAllowMigration);return!h._shouldAllowMigration||!E.length&&!c.has(h)?new r(h,e,n,p):(c.has(h)||(h=E[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==h&&!o.has(g))try{await g._remove(s)}catch{}})),new r(h,e,n,p))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zE(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(D_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(__(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(T_(e))return"Blackberry";if(b_(e))return"Webos";if(y_(e))return"Safari";if((e.includes("chrome/")||w_(e))&&!e.includes("edge/"))return"Chrome";if(I_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function __(r=ze()){return/firefox\//i.test(r)}function y_(r=ze()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function w_(r=ze()){return/crios\//i.test(r)}function D_(r=ze()){return/iemobile/i.test(r)}function I_(r=ze()){return/android/i.test(r)}function T_(r=ze()){return/blackberry/i.test(r)}function b_(r=ze()){return/webos/i.test(r)}function vd(r=ze()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function P0(r=ze()){return vd(r)&&!!window.navigator?.standalone}function N0(){return _E()&&document.documentMode===10}function A_(r=ze()){return vd(r)||I_(r)||b_(r)||T_(r)||/windows phone/i.test(r)||D_(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v_(r,e=[]){let t;switch(r){case"Browser":t=zE(ze());break;case"Worker":t=`${zE(ze())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Tr}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function O0(r,e={}){return bt(r,"GET","/v2/passwordPolicy",lt(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k0=6,Bd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??k0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dd=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new kc(this),this.idTokenSubscription=new kc(this),this.beforeStateQueue=new hd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=B_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Wn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await mo.create(this,e)}catch(n){fo(`Failed to initialize persistence: ${n}`),this.persistenceManager=await mo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){fo(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&he(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Pc(this,{idToken:e}),n=await zn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(zt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return he(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Nc(e)}catch(i){if(Ad(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=y0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(zt(this.app))return Promise.reject(ps(this));let t=e?je(e):null;return t&&he(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&he(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return zt(this.app)?Promise.reject(ps(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return zt(this.app)?Promise.reject(ps(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Wn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await O0(this),t=new Bd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new $n("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await R0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Wn(e)||this._popupRedirectResolver;he(t,this,"argument-error"),this.redirectPersistenceManager=await mo.create(this,[Wn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=_o(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&he(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(he(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=_o(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return he(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=v_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(zt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&fo(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Is(r){return je(r)}var kc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=DE(t=>this.observer=t)}get next(){return he(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function x0(r){Yc=r}function S_(r){return Yc.loadJS(r)}function F0(){return Yc.recaptchaEnterpriseScript}function L0(){return Yc.gapiScript}function R_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fd=class{constructor(){this.enterprise=new pd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},pd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V0="recaptcha-enterprise",Co="NO_RECAPTCHA",WE="onFirebaseAuthREInstanceReady",Do=class r{constructor(e){this.type=V0,this.auth=Is(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{g_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Rc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;KE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Co)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new fd().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&KE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=F0();c.length!==0&&(c+=o+`&onload=${WE}`),r.scriptInjectionDeferred=new Si,window[WE]=()=>{r.scriptInjectionDeferred?.resolve()},S_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Do.scriptInjectionDeferred=null;async function ho(r,e,t,n=!1,s=!1){let i=new Do(r),a;if(s)a=Co;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Eo(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await ho(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await ho(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await ho(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await ho(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await ho(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function M0(r){let e=Is(r),t=await g_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Rc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Do(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P_(r,e){let t=Oi(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(fn(i,e??{}))return s;gn(s,"already-initialized")}return t.initialize({options:e})}function G0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Wn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function N_(r,e,t){let n=Is(r);he(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=O_(e),{host:a,port:o}=U0(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){he(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),he(fn(l,n.config.emulator)&&fn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,ds(a)?gc(`${i}//${a}${c}`):s||H0()}function O_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function U0(r){let e=O_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:QE(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:QE(a)}}}function QE(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function H0(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return vn("not implemented")}_getIdTokenResponse(e){return vn("not implemented")}_linkToIdToken(e,t){return vn("not implemented")}_getReauthenticationResolver(e){return vn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function j0(r,e){return bt(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function q0(r,e){return Ds(r,"POST","/v1/accounts:signInWithPassword",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function K0(r,e){return Ds(r,"POST","/v1/accounts:signInWithEmailLink",lt(r,e))}async function $0(r,e){return Ds(r,"POST","/v1/accounts:signInWithEmailLink",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Io=class r extends Cs{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Eo(e,t,"signInWithPassword",q0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return K0(e,{email:this._email,oobCode:this._password});default:gn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Eo(e,n,"signUpPassword",j0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return $0(e,{idToken:t,email:this._email,oobCode:this._password});default:gn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ki(r,e){return Ds(r,"POST","/v1/accounts:signInWithIdp",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J0="http://localhost",Es=class r extends Cs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):gn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return ki(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,ki(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ki(e,t)}buildRequest(){let e={requestUri:J0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ri(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YE(r,e){return bt(r,"POST","/v1/accounts:sendVerificationCode",lt(r,e))}async function z0(r,e){return Ds(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,e))}async function W0(r,e){let t=await Ds(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,e));if(t.temporaryProof)throw Bo(r,"account-exists-with-different-credential",t);return t}var Q0={USER_NOT_FOUND:"user-not-found"};async function Y0(r,e){let t={...e,operation:"REAUTH"};return Ds(r,"POST","/v1/accounts:signInWithPhoneNumber",lt(r,t),Q0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var To=class r extends Cs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return z0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return W0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Y0(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X0(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Z0(r){let e=Pi(Ni(r)).link,t=e?Pi(Ni(e)).deep_link_id:null,n=Pi(Ni(r)).deep_link_id;return(n?Pi(Ni(n)).link:null)||n||t||e||r}var xc=class r{constructor(e){let t=Pi(Ni(e)),n=t.apiKey??null,s=t.oobCode??null,i=X0(t.mode??null);he(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=Z0(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Io._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=xc.parseLink(t);return he(n,"argument-error"),Io._fromEmailAndCode(e,n.code,n.tenantId)}};Fi.PROVIDER_ID="password";Fi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Fi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _s=class extends bo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class r extends _s{constructor(){super("facebook.com")}static credential(e){return Es._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ao.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ao.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ys=class r extends _s{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Es._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};ys.GOOGLE_SIGN_IN_METHOD="google.com";ys.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class r extends _s{constructor(){super("github.com")}static credential(e){return Es._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};vo.GITHUB_SIGN_IN_METHOD="github.com";vo.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var So=class r extends _s{constructor(){super("twitter.com")}static credential(e,t){return Es._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};So.TWITTER_SIGN_IN_METHOD="twitter.com";So.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ro=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await zn._fromIdTokenResponse(e,n,s),a=XE(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=XE(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function XE(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gd=class r extends Vt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function k_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?gd._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eA(r,e,t=!1){let n=await yo(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Ro._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tA(r,e,t=!1){let{auth:n}=r;if(zt(n.app))return Promise.reject(ps(n));let s="reauthenticate";try{let i=await yo(r,k_(n,s,e,r),t);he(i.idToken,n,"internal-error");let a=bd(i.idToken);he(a,n,"internal-error");let{sub:o}=a;return he(r.uid===o,n,"user-mismatch"),Ro._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&gn(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nA(r,e,t=!1){if(zt(r.app))return Promise.reject(ps(r));let n="signIn",s=await k_(r,n,e),i=await Ro._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x_(r,e,t,n){return je(r).onIdTokenChanged(e,t,n)}function F_(r,e,t){return je(r).beforeAuthStateChanged(e,t)}function Sd(r,e,t,n){return je(r).onAuthStateChanged(e,t,n)}function Rd(r){return je(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZE(r,e){return bt(r,"POST","/v2/accounts/mfaEnrollment:start",lt(r,e))}function rA(r,e){return bt(r,"POST","/v2/accounts/mfaEnrollment:finalize",lt(r,e))}function sA(r,e){return bt(r,"POST","/v2/accounts/mfaEnrollment:start",lt(r,e))}function iA(r,e){return bt(r,"POST","/v2/accounts/mfaEnrollment:finalize",lt(r,e))}var Fc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Fc,"1"),this.storage.removeItem(Fc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aA=1e3,oA=10,Vc=class extends Lc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=A_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);N0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,oA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},aA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Vc.type="LOCAL";var L_=Vc;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uA=1e3;function nd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function rd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var md=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=rd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:nd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=rd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=rd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(p=>p.name===n);h&&t(h.value),l.deleted.find(p=>p.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=nd(n),i=setInterval(()=>{let o=nd(n);o!==s&&(t(o),s=o)},uA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};md.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mc=class extends Lc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Mc.type="SESSION";var Pd=Mc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gc=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await cA(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Gc.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nd(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cd=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Nd("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let p=d;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(p.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sn(){return window}function lA(r){Sn().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function V_(){return typeof Sn().WorkerGlobalScope<"u"&&typeof Sn().importScripts=="function"}async function hA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function BA(){return navigator?.serviceWorker?.controller||null}function dA(){return V_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M_="firebaseLocalStorageDb",fA=1,Li="firebaseLocalStorage",Uc="fbase_key",e_="firebase:auth:idb",pA=800,gA=3,t_=800,Oo=2500,xi="DB_TIMEOUT",ws=class{constructor(e){this.request=e}toPromise(e=Oo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(xi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function Xc(r,e){return r.transaction([Li],e?"readwrite":"readonly").objectStore(Li)}function mA(){let r=indexedDB.deleteDatabase(M_);return new ws(r).toPromise()}function G_(){let r=indexedDB.open(M_,fA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(xi)))},Oo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Li,{keyPath:Uc})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Li))n=!0,e(i);else{i.close();try{await mA();let a=await G_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function CA(r,e,t,n=Oo){let s=Xc(r,!0).put({[Uc]:e,value:t});return new ws(s).toPromise(n)}async function EA(r,e){let t=Xc(r,!1).get(e),n=await new ws(t).toPromise();return n===void 0?null:n.value}function _A(r,e,t=Oo){let n=Xc(r,!0).delete(e);return new ws(n).toPromise(t)}function yA(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function n_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function sd(r,e,t,n=Oo){let s=r.transaction([Li],"readwrite"),i=s.objectStore(Li);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(xi))}},n),p=g=>{c||(c=!0,clearTimeout(d),a(g))},E=g=>{c||(c=!0,clearTimeout(d),o(g))};try{s.addEventListener("complete",()=>{l&&p(h)}),s.addEventListener("error",()=>E(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>E(yA(s)));let g=i.get(e);g.addEventListener("error",()=>E(g.error)),g.addEventListener("success",()=>{if(!c)try{let N=g.result,L=N?.value??null,{request:z,changed:ee}=t(i,N);if(!z){h={changed:!1,skipped:!0,existingValue:L},l=!0;return}h={changed:ee,skipped:!1,existingValue:L},z.addEventListener("error",()=>E(z.error)),z.addEventListener("success",()=>{l=!0})}catch(N){try{s.abort()}catch{}E(N)}})}catch(g){E(g)}})}var Hc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=G_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===xi||!t()||n++>gA)throw a}}}async initializeServiceWorkerMessaging(){return V_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gc._getInstance(dA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await hA(),!this.activeServiceWorker)return;this.sender=new Cd(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||BA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await CA(e,Fc,"1",t_),await _A(e,Fc,t_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===xi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>sd(i,e,(a,o)=>({changed:n_(o,t),request:a.put({[Uc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>sd(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:n_(c,t),request:o.put({[Uc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>EA(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===xi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>sd(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=Xc(i,!1).getAll();return new ws(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&fo(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(e_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(e_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},pA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Hc.type="LOCAL";var U_=Hc;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function r_(r,e){return bt(r,"POST","/v2/accounts/mfaSignIn:start",lt(r,e))}function wA(r,e){return bt(r,"POST","/v2/accounts/mfaSignIn:finalize",lt(r,e))}function DA(r,e){return bt(r,"POST","/v2/accounts/mfaSignIn:finalize",lt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YP=R_("rcb"),XP=new ms(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tc="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IA(r,e,t){if(!r._getRecaptchaConfig())try{await M0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){he(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Eo(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Co){he(t?.type===Tc,l,"argument-error");let d=await id(l,h,t);return ZE(l,d)}return ZE(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{he(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;he(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Eo(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Co){he(t?.type===Tc,h,"argument-error");let p=await id(h,d,t);return r_(h,p)}return r_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Eo(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Co){he(t?.type===Tc,c,"argument-error");let h=await id(c,l,t);return YE(c,h)}return YE(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function id(r,e,t){he(t.type===Tc,r,"argument-error");let n=await t.verify();he(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Is(e)}verifyPhoneNumber(e,t){return IA(this.auth,e,je(t))}static credential(e,t){return To._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?To._fromTokenResponse(t,n):null}};Po.PROVIDER_ID="phone";Po.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H_(r,e){return e?Wn(e):(he(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var No=class extends Cs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ki(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ki(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ki(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function TA(r){return nA(r.auth,new No(r),r.bypassAuthState)}function bA(r){let{auth:e,user:t}=r;return he(t,e,"internal-error"),tA(t,new No(r),r.bypassAuthState)}async function AA(r){let{auth:e,user:t}=r;return he(t,e,"internal-error"),eA(t,new No(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return TA;case"linkViaPopup":case"linkViaRedirect":return AA;case"reauthViaPopup":case"reauthViaRedirect":return bA;default:gn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vA=new ms(2e3,1e4);async function Od(r,e,t){if(zt(r.app))return Promise.reject(rn(r,"operation-not-supported-in-this-environment"));let n=Is(r);C0(r,e,bo);let s=H_(n,t);return new qc(n,"signInViaPopup",e,s).executeNotNull()}var qc=class r extends jc{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return he(e,this.auth,"internal-error"),e}async onExecution(){gs(this.filter.length===1,"Popup operations only handle one event");let e=Nd();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(rn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(rn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(rn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,vA.get())}};e()}};qc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SA="pendingRedirect",bc=new Map,Ed=class extends jc{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=bc.get(this.auth._key());if(!e){try{let n=await RA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}bc.set(this.auth._key(),e)}return this.bypassAuthState||bc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function RA(r,e){let t=OA(e),n=NA(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function PA(r,e){bc.set(r._key(),e)}function NA(r){return Wn(r._redirectPersistence)}function OA(r){return Ic(SA,r.config.apiKey,r.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kA(r,e,t=!1){if(zt(r.app))return Promise.reject(ps(r));let n=Is(r),s=H_(n,e),a=await new Ed(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xA=600*1e3,_d=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!FA(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!j_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(rn(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=xA&&this.cachedEventUids.clear(),this.cachedEventUids.has(s_(e))}saveEventToCache(e){this.cachedEventUids.add(s_(e)),this.lastProcessedEventTime=Date.now()}};function s_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function j_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function FA(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return j_(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LA(r,e={}){return bt(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,MA=/^https?/;async function GA(r){if(r.config.emulator)return;let{authorizedDomains:e}=await LA(r);for(let t of e)try{if(UA(t))return}catch{}gn(r,"unauthorized-domain")}function UA(r){let e=od(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!MA.test(t))return!1;if(VA.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HA=new ms(3e4,6e4);function i_(){let r=Sn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function jA(r){return new Promise((e,t)=>{function n(){i_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{i_(),t(rn(r,"network-request-failed"))},timeout:HA.get()})}if(Sn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Sn().gapi?.load)n();else{let s=R_("iframefcb");return Sn()[s]=()=>{gapi.load?n():t(rn(r,"network-request-failed"))},S_(`${L0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Ac=null,e})}var Ac=null;function qA(r){return Ac=Ac||jA(r),Ac}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KA=new ms(5e3,15e3),$A="__/auth/iframe",JA="emulator/auth/iframe",zA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},WA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function QA(r){let e=r.config;he(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?Td(e,JA):`https://${r.config.authDomain}/${$A}`,n={apiKey:e.apiKey,appName:r.name,v:Tr},s=WA.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${Ri(n).slice(1)}`}async function YA(r){let e=await qA(r),t=Sn().gapi;return he(t,r,"internal-error"),e.open({where:document.body,url:QA(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:zA,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=rn(r,"network-request-failed"),o=Sn().setTimeout(()=>{i(a)},KA.get());function c(){Sn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ZA=500,ev=600,tv="_blank",nv="http://localhost",Kc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function rv(r,e,t,n=ZA,s=ev){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...XA,width:n.toString(),height:s.toString(),top:i,left:a},l=ze().toLowerCase();t&&(o=w_(l)?tv:t),__(l)&&(e=e||nv,c.scrollbars="yes");let h=Object.entries(c).reduce((p,[E,g])=>`${p}${E}=${g},`,"");if(P0(l)&&o!=="_self")return sv(e||"",o),new Kc(null);let d=window.open(e||"",o,h);he(d,r,"popup-blocked");try{d.focus()}catch{}return new Kc(d)}function sv(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iv="__/auth/handler",av="emulator/auth/handler",ov=encodeURIComponent("fac");async function a_(r,e,t,n,s,i){he(r.config.authDomain,r,"auth-domain-config-required"),he(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Tr,eventId:s};if(e instanceof bo){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",wE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof _s){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${ov}=${encodeURIComponent(c)}`:"";return`${uv(r)}?${Ri(o).slice(1)}${l}`}function uv({config:r}){return r.emulator?Td(r,av):`https://${r.authDomain}/${iv}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ad="webStorageSupport",yd=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Pd,this._completeRedirectFn=kA,this._overrideRedirectResult=PA}async _openPopup(e,t,n,s){gs(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await a_(e,t,n,od(),s);return rv(e,i,Nd())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await a_(e,t,n,od(),s);return lA(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(gs(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await YA(e),n=new _d(e);return t.register("authEvent",s=>(he(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(ad,{type:ad},s=>{let i=s?.[0]?.[ad];i!==void 0&&t(!!i),gn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=GA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return A_()||y_()||vd()}},q_=yd,$c=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return vn("unexpected MultiFactorSessionType")}}},wd=class r extends $c{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return rA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return wA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Jc=class{constructor(){}static assertion(e){return wd._fromCredential(e)}};Jc.FACTOR_ID="phone";var zc=class{static assertionForEnrollment(e,t){return Wc._fromSecret(e,t)}static assertionForSignIn(e,t){return Wc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;he(typeof t.user?.auth<"u","internal-error");let n=await sA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Qc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};zc.FACTOR_ID="totp";var Wc=class r extends $c{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return he(typeof this.secret<"u",e,"argument-error"),iA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){he(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return DA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Qc=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(wc(e)||wc(t))&&(n=!0),n&&(wc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),wc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function wc(r){return typeof r>"u"||r?.length===0}var o_="@firebase/auth",u_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dd=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){he(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cv(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function lv(r){Ir(new nn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;he(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:v_(r)},l=new dd(n,s,i,c);return G0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Ir(new nn("auth-internal",e=>{let t=Is(e.getProvider("auth").getImmediate());return(n=>new Dd(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),pn(o_,u_,cv(r)),pn(o_,u_,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hv(){return document.getElementsByTagName("head")?.[0]??document}function Bv(r){return new Promise((e,t)=>{let n=document.createElement("script");try{jE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=rn("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",hv().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dv=300,fv=FB("authIdTokenMaxAge")||dv,c_=null,pv=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>fv)return;let s=t?.token;c_!==s&&(c_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function kd(r=ed()){let e=Oi(r,"auth");if(e.isInitialized())return e.getImmediate();let t=P_(r,{popupRedirectResolver:q_,persistence:[U_,L_,Pd]}),n=FB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=pv(i.toString());F_(t,a,()=>a(t.currentUser)),x_(t,o=>a(o))}}let s=fE("auth");return s&&N_(t,`http://${s}`),t}x0({loadJS:Bv,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});lv("Browser");var K_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},$_={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Qn,xd;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,y){function D(){}D.prototype=y.prototype,b.F=y.prototype,b.prototype=new D,b.prototype.constructor=b,b.D=function(v,A,x){for(var T=Array(arguments.length-2),Et=2;Et<arguments.length;Et++)T[Et-2]=arguments[Et];return y.prototype[A].apply(v,T)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,y,D){D||(D=0);let v=Array(16);if(typeof y=="string")for(var A=0;A<16;++A)v[A]=y.charCodeAt(D++)|y.charCodeAt(D++)<<8|y.charCodeAt(D++)<<16|y.charCodeAt(D++)<<24;else for(A=0;A<16;++A)v[A]=y[D++]|y[D++]<<8|y[D++]<<16|y[D++]<<24;y=b.g[0],D=b.g[1],A=b.g[2];let x=b.g[3],T;T=y+(x^D&(A^x))+v[0]+3614090360&4294967295,y=D+(T<<7&4294967295|T>>>25),T=x+(A^y&(D^A))+v[1]+3905402710&4294967295,x=y+(T<<12&4294967295|T>>>20),T=A+(D^x&(y^D))+v[2]+606105819&4294967295,A=x+(T<<17&4294967295|T>>>15),T=D+(y^A&(x^y))+v[3]+3250441966&4294967295,D=A+(T<<22&4294967295|T>>>10),T=y+(x^D&(A^x))+v[4]+4118548399&4294967295,y=D+(T<<7&4294967295|T>>>25),T=x+(A^y&(D^A))+v[5]+1200080426&4294967295,x=y+(T<<12&4294967295|T>>>20),T=A+(D^x&(y^D))+v[6]+2821735955&4294967295,A=x+(T<<17&4294967295|T>>>15),T=D+(y^A&(x^y))+v[7]+4249261313&4294967295,D=A+(T<<22&4294967295|T>>>10),T=y+(x^D&(A^x))+v[8]+1770035416&4294967295,y=D+(T<<7&4294967295|T>>>25),T=x+(A^y&(D^A))+v[9]+2336552879&4294967295,x=y+(T<<12&4294967295|T>>>20),T=A+(D^x&(y^D))+v[10]+4294925233&4294967295,A=x+(T<<17&4294967295|T>>>15),T=D+(y^A&(x^y))+v[11]+2304563134&4294967295,D=A+(T<<22&4294967295|T>>>10),T=y+(x^D&(A^x))+v[12]+1804603682&4294967295,y=D+(T<<7&4294967295|T>>>25),T=x+(A^y&(D^A))+v[13]+4254626195&4294967295,x=y+(T<<12&4294967295|T>>>20),T=A+(D^x&(y^D))+v[14]+2792965006&4294967295,A=x+(T<<17&4294967295|T>>>15),T=D+(y^A&(x^y))+v[15]+1236535329&4294967295,D=A+(T<<22&4294967295|T>>>10),T=y+(A^x&(D^A))+v[1]+4129170786&4294967295,y=D+(T<<5&4294967295|T>>>27),T=x+(D^A&(y^D))+v[6]+3225465664&4294967295,x=y+(T<<9&4294967295|T>>>23),T=A+(y^D&(x^y))+v[11]+643717713&4294967295,A=x+(T<<14&4294967295|T>>>18),T=D+(x^y&(A^x))+v[0]+3921069994&4294967295,D=A+(T<<20&4294967295|T>>>12),T=y+(A^x&(D^A))+v[5]+3593408605&4294967295,y=D+(T<<5&4294967295|T>>>27),T=x+(D^A&(y^D))+v[10]+38016083&4294967295,x=y+(T<<9&4294967295|T>>>23),T=A+(y^D&(x^y))+v[15]+3634488961&4294967295,A=x+(T<<14&4294967295|T>>>18),T=D+(x^y&(A^x))+v[4]+3889429448&4294967295,D=A+(T<<20&4294967295|T>>>12),T=y+(A^x&(D^A))+v[9]+568446438&4294967295,y=D+(T<<5&4294967295|T>>>27),T=x+(D^A&(y^D))+v[14]+3275163606&4294967295,x=y+(T<<9&4294967295|T>>>23),T=A+(y^D&(x^y))+v[3]+4107603335&4294967295,A=x+(T<<14&4294967295|T>>>18),T=D+(x^y&(A^x))+v[8]+1163531501&4294967295,D=A+(T<<20&4294967295|T>>>12),T=y+(A^x&(D^A))+v[13]+2850285829&4294967295,y=D+(T<<5&4294967295|T>>>27),T=x+(D^A&(y^D))+v[2]+4243563512&4294967295,x=y+(T<<9&4294967295|T>>>23),T=A+(y^D&(x^y))+v[7]+1735328473&4294967295,A=x+(T<<14&4294967295|T>>>18),T=D+(x^y&(A^x))+v[12]+2368359562&4294967295,D=A+(T<<20&4294967295|T>>>12),T=y+(D^A^x)+v[5]+4294588738&4294967295,y=D+(T<<4&4294967295|T>>>28),T=x+(y^D^A)+v[8]+2272392833&4294967295,x=y+(T<<11&4294967295|T>>>21),T=A+(x^y^D)+v[11]+1839030562&4294967295,A=x+(T<<16&4294967295|T>>>16),T=D+(A^x^y)+v[14]+4259657740&4294967295,D=A+(T<<23&4294967295|T>>>9),T=y+(D^A^x)+v[1]+2763975236&4294967295,y=D+(T<<4&4294967295|T>>>28),T=x+(y^D^A)+v[4]+1272893353&4294967295,x=y+(T<<11&4294967295|T>>>21),T=A+(x^y^D)+v[7]+4139469664&4294967295,A=x+(T<<16&4294967295|T>>>16),T=D+(A^x^y)+v[10]+3200236656&4294967295,D=A+(T<<23&4294967295|T>>>9),T=y+(D^A^x)+v[13]+681279174&4294967295,y=D+(T<<4&4294967295|T>>>28),T=x+(y^D^A)+v[0]+3936430074&4294967295,x=y+(T<<11&4294967295|T>>>21),T=A+(x^y^D)+v[3]+3572445317&4294967295,A=x+(T<<16&4294967295|T>>>16),T=D+(A^x^y)+v[6]+76029189&4294967295,D=A+(T<<23&4294967295|T>>>9),T=y+(D^A^x)+v[9]+3654602809&4294967295,y=D+(T<<4&4294967295|T>>>28),T=x+(y^D^A)+v[12]+3873151461&4294967295,x=y+(T<<11&4294967295|T>>>21),T=A+(x^y^D)+v[15]+530742520&4294967295,A=x+(T<<16&4294967295|T>>>16),T=D+(A^x^y)+v[2]+3299628645&4294967295,D=A+(T<<23&4294967295|T>>>9),T=y+(A^(D|~x))+v[0]+4096336452&4294967295,y=D+(T<<6&4294967295|T>>>26),T=x+(D^(y|~A))+v[7]+1126891415&4294967295,x=y+(T<<10&4294967295|T>>>22),T=A+(y^(x|~D))+v[14]+2878612391&4294967295,A=x+(T<<15&4294967295|T>>>17),T=D+(x^(A|~y))+v[5]+4237533241&4294967295,D=A+(T<<21&4294967295|T>>>11),T=y+(A^(D|~x))+v[12]+1700485571&4294967295,y=D+(T<<6&4294967295|T>>>26),T=x+(D^(y|~A))+v[3]+2399980690&4294967295,x=y+(T<<10&4294967295|T>>>22),T=A+(y^(x|~D))+v[10]+4293915773&4294967295,A=x+(T<<15&4294967295|T>>>17),T=D+(x^(A|~y))+v[1]+2240044497&4294967295,D=A+(T<<21&4294967295|T>>>11),T=y+(A^(D|~x))+v[8]+1873313359&4294967295,y=D+(T<<6&4294967295|T>>>26),T=x+(D^(y|~A))+v[15]+4264355552&4294967295,x=y+(T<<10&4294967295|T>>>22),T=A+(y^(x|~D))+v[6]+2734768916&4294967295,A=x+(T<<15&4294967295|T>>>17),T=D+(x^(A|~y))+v[13]+1309151649&4294967295,D=A+(T<<21&4294967295|T>>>11),T=y+(A^(D|~x))+v[4]+4149444226&4294967295,y=D+(T<<6&4294967295|T>>>26),T=x+(D^(y|~A))+v[11]+3174756917&4294967295,x=y+(T<<10&4294967295|T>>>22),T=A+(y^(x|~D))+v[2]+718787259&4294967295,A=x+(T<<15&4294967295|T>>>17),T=D+(x^(A|~y))+v[9]+3951481745&4294967295,b.g[0]=b.g[0]+y&4294967295,b.g[1]=b.g[1]+(A+(T<<21&4294967295|T>>>11))&4294967295,b.g[2]=b.g[2]+A&4294967295,b.g[3]=b.g[3]+x&4294967295}n.prototype.v=function(b,y){y===void 0&&(y=b.length);let D=y-this.blockSize,v=this.C,A=this.h,x=0;for(;x<y;){if(A==0)for(;x<=D;)s(this,b,x),x+=this.blockSize;if(typeof b=="string"){for(;x<y;)if(v[A++]=b.charCodeAt(x++),A==this.blockSize){s(this,v),A=0;break}}else for(;x<y;)if(v[A++]=b[x++],A==this.blockSize){s(this,v),A=0;break}}this.h=A,this.o+=y},n.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var y=1;y<b.length-8;++y)b[y]=0;y=this.o*8;for(var D=b.length-8;D<b.length;++D)b[D]=y&255,y/=256;for(this.v(b),b=Array(16),y=0,D=0;D<4;++D)for(let v=0;v<32;v+=8)b[y++]=this.g[D]>>>v&255;return b};function i(b,y){var D=o;return Object.prototype.hasOwnProperty.call(D,b)?D[b]:D[b]=y(b)}function a(b,y){this.h=y;let D=[],v=!0;for(let A=b.length-1;A>=0;A--){let x=b[A]|0;v&&x==y||(D[A]=x,v=!1)}this.g=D}var o={};function c(b){return-128<=b&&b<128?i(b,function(y){return new a([y|0],y<0?-1:0)}):new a([b|0],b<0?-1:0)}function l(b){if(isNaN(b)||!isFinite(b))return d;if(b<0)return L(l(-b));let y=[],D=1;for(let v=0;b>=D;v++)y[v]=b/D|0,D*=4294967296;return new a(y,0)}function h(b,y){if(b.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(b.charAt(0)=="-")return L(h(b.substring(1),y));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(y,8)),v=d;for(let x=0;x<b.length;x+=8){var A=Math.min(8,b.length-x);let T=parseInt(b.substring(x,x+A),y);A<8?(A=l(Math.pow(y,A)),v=v.j(A).add(l(T))):(v=v.j(D),v=v.add(l(T)))}return v}var d=c(0),p=c(1),E=c(16777216);r=a.prototype,r.m=function(){if(N(this))return-L(this).m();let b=0,y=1;for(let D=0;D<this.g.length;D++){let v=this.i(D);b+=(v>=0?v:4294967296+v)*y,y*=4294967296}return b},r.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(g(this))return"0";if(N(this))return"-"+L(this).toString(b);let y=l(Math.pow(b,6));var D=this;let v="";for(;;){let A=Be(D,y).g;D=z(D,A.j(y));let x=((D.g.length>0?D.g[0]:D.h)>>>0).toString(b);if(D=A,g(D))return x+v;for(;x.length<6;)x="0"+x;v=x+v}},r.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function g(b){if(b.h!=0)return!1;for(let y=0;y<b.g.length;y++)if(b.g[y]!=0)return!1;return!0}function N(b){return b.h==-1}r.l=function(b){return b=z(this,b),N(b)?-1:g(b)?0:1};function L(b){let y=b.g.length,D=[];for(let v=0;v<y;v++)D[v]=~b.g[v];return new a(D,~b.h).add(p)}r.abs=function(){return N(this)?L(this):this},r.add=function(b){let y=Math.max(this.g.length,b.g.length),D=[],v=0;for(let A=0;A<=y;A++){let x=v+(this.i(A)&65535)+(b.i(A)&65535),T=(x>>>16)+(this.i(A)>>>16)+(b.i(A)>>>16);v=T>>>16,x&=65535,T&=65535,D[A]=T<<16|x}return new a(D,D[D.length-1]&-2147483648?-1:0)};function z(b,y){return b.add(L(y))}r.j=function(b){if(g(this)||g(b))return d;if(N(this))return N(b)?L(this).j(L(b)):L(L(this).j(b));if(N(b))return L(this.j(L(b)));if(this.l(E)<0&&b.l(E)<0)return l(this.m()*b.m());let y=this.g.length+b.g.length,D=[];for(var v=0;v<2*y;v++)D[v]=0;for(v=0;v<this.g.length;v++)for(let A=0;A<b.g.length;A++){let x=this.i(v)>>>16,T=this.i(v)&65535,Et=b.i(A)>>>16,qt=b.i(A)&65535;D[2*v+2*A]+=T*qt,ee(D,2*v+2*A),D[2*v+2*A+1]+=x*qt,ee(D,2*v+2*A+1),D[2*v+2*A+1]+=T*Et,ee(D,2*v+2*A+1),D[2*v+2*A+2]+=x*Et,ee(D,2*v+2*A+2)}for(b=0;b<y;b++)D[b]=D[2*b+1]<<16|D[2*b];for(b=y;b<2*y;b++)D[b]=0;return new a(D,0)};function ee(b,y){for(;(b[y]&65535)!=b[y];)b[y+1]+=b[y]>>>16,b[y]&=65535,y++}function Q(b,y){this.g=b,this.h=y}function Be(b,y){if(g(y))throw Error("division by zero");if(g(b))return new Q(d,d);if(N(b))return y=Be(L(b),y),new Q(L(y.g),L(y.h));if(N(y))return y=Be(b,L(y)),new Q(L(y.g),y.h);if(b.g.length>30){if(N(b)||N(y))throw Error("slowDivide_ only works with positive integers.");for(var D=p,v=y;v.l(b)<=0;)D=Ee(D),v=Ee(v);var A=de(D,1),x=de(v,1);for(v=de(v,2),D=de(D,2);!g(v);){var T=x.add(v);T.l(b)<=0&&(A=A.add(D),x=T),v=de(v,1),D=de(D,1)}return y=z(b,A.j(y)),new Q(A,y)}for(A=d;b.l(y)>=0;){for(D=Math.max(1,Math.floor(b.m()/y.m())),v=Math.ceil(Math.log(D)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),x=l(D),T=x.j(y);N(T)||T.l(b)>0;)D-=v,x=l(D),T=x.j(y);g(x)&&(x=p),A=A.add(x),b=z(b,T)}return new Q(A,b)}r.B=function(b){return Be(this,b).h},r.and=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)&b.i(v);return new a(D,this.h&b.h)},r.or=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)|b.i(v);return new a(D,this.h|b.h)},r.xor=function(b){let y=Math.max(this.g.length,b.g.length),D=[];for(let v=0;v<y;v++)D[v]=this.i(v)^b.i(v);return new a(D,this.h^b.h)};function Ee(b){let y=b.g.length+1,D=[];for(let v=0;v<y;v++)D[v]=b.i(v)<<1|b.i(v-1)>>>31;return new a(D,b.h)}function de(b,y){let D=y>>5;y%=32;let v=b.g.length-D,A=[];for(let x=0;x<v;x++)A[x]=y>0?b.i(x+D)>>>y|b.i(x+D+1)<<32-y:b.i(x+D);return new a(A,b.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,xd=$_.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,Qn=$_.Integer=a}).apply(typeof K_<"u"?K_:typeof self<"u"?self:typeof window<"u"?window:{});function ht(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Zc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Yn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Fd,gv,Vi,Ld,ko,el,Vd,Md,Gd;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Zc=="object"&&Zc];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var m=0;m<u.length-1;m++){var O=u[m];if(!(O in f))break e;f=f[O]}u=u[u.length-1],m=f[u],B=B(m),B!=m&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],m;for(m in B)Object.prototype.hasOwnProperty.call(B,m)&&f.push([m,B[m]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var m=f.slice();return m.push.apply(m,arguments),u.apply(this,m)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(m,O,G){for(var ne=Array(arguments.length-2),De=2;De<arguments.length;De++)ne[De-2]=arguments[De];return B.prototype[O].apply(m,ne)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function E(u){let B=u.length;if(B>0){let f=Array(B);for(let m=0;m<B;m++)f[m]=u[m];return f}return[]}function g(u,B){for(let m=1;m<arguments.length;m++){let O=arguments[m];var f=typeof O;if(f=f!="object"?f:O?Array.isArray(O)?"array":f:"null",f=="array"||f=="object"&&typeof O.length=="number"){f=u.length||0;let G=O.length||0;u.length=f+G;for(let ne=0;ne<G;ne++)u[f+ne]=O[ne]}else u.push(O)}}class N{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function L(u){a.setTimeout(()=>{throw u},0)}function z(){var u=b;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class ee{constructor(){this.h=this.g=null}add(B,f){let m=Q.get();m.set(B,f),this.h?this.h.next=m:this.g=m,this.h=m}}var Q=new N(()=>new Be,u=>u.reset());class Be{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Ee,de=!1,b=new ee,y=()=>{let u=Promise.resolve(void 0);Ee=()=>{u.then(D)}};function D(){for(var u;u=z();){try{u.h.call(u.g)}catch(f){L(f)}var B=Q;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}de=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function A(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}A.prototype.h=function(){this.defaultPrevented=!0};var x=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function T(u){return/^[\s\xa0]*$/.test(u)}function Et(u,B){A.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(Et,A),Et.prototype.init=function(u,B){let f=this.type=u.type,m=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&Et.Z.h.call(this)},Et.prototype.h=function(){Et.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var qt="closure_listenable_"+(Math.random()*1e6|0),Yu=0;function Ii(u,B,f,m,O){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!m,this.ha=O,this.key=++Yu,this.da=this.fa=!1}function us(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function dr(u,B,f){for(let m in u)B.call(f,u[m],m,u)}function Xu(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function fr(u){let B={};for(let f in u)B[f]=u[f];return B}let $a="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function pr(u,B){let f,m;for(let O=1;O<arguments.length;O++){m=arguments[O];for(f in m)u[f]=m[f];for(let G=0;G<$a.length;G++)f=$a[G],Object.prototype.hasOwnProperty.call(m,f)&&(u[f]=m[f])}}function Hn(u){this.src=u,this.g={},this.h=0}Hn.prototype.add=function(u,B,f,m,O){let G=u.toString();u=this.g[G],u||(u=this.g[G]=[],this.h++);let ne=tn(u,B,m,O);return ne>-1?(B=u[ne],f||(B.fa=!1)):(B=new Ii(B,this.src,G,!!m,O),B.fa=f,u.push(B)),B};function Ja(u,B){let f=B.type;if(f in u.g){var m=u.g[f],O=Array.prototype.indexOf.call(m,B,void 0),G;(G=O>=0)&&Array.prototype.splice.call(m,O,1),G&&(us(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function tn(u,B,f,m){for(let O=0;O<u.length;++O){let G=u[O];if(!G.da&&G.listener==B&&G.capture==!!f&&G.ha==m)return O}return-1}var Kt="closure_lm_"+(Math.random()*1e6|0),dn={};function jn(u,B,f,m,O){if(Array.isArray(B)){for(let G=0;G<B.length;G++)jn(u,B[G],f,m,O);return null}return f=Kn(f),u&&u[qt]?u.J(B,f,o(m)?!!m.capture:!1,O):fB(u,B,f,!1,m,O)}function fB(u,B,f,m,O,G){if(!B)throw Error("Invalid event type");let ne=o(O)?!!O.capture:!!O,De=Me(u);if(De||(u[Kt]=De=new Hn(u)),f=De.add(B,f,m,ne,G),f.proxy)return f;if(m=Zu(),f.proxy=m,m.src=u,m.listener=f,u.addEventListener)x||(O=ne),O===void 0&&(O=!1),u.addEventListener(B.toString(),m,O);else if(u.attachEvent)u.attachEvent(Dn(B.toString()),m);else if(u.addListener&&u.removeListener)u.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Zu(){function u(f){return B.call(u.src,u.listener,f)}let B=$t;return u}function Ti(u,B,f,m,O){if(Array.isArray(B))for(var G=0;G<B.length;G++)Ti(u,B[G],f,m,O);else m=o(m)?!!m.capture:!!m,f=Kn(f),u&&u[qt]?(u=u.i,G=String(B).toString(),G in u.g&&(B=u.g[G],f=tn(B,f,m,O),f>-1&&(us(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[G],u.h--)))):u&&(u=Me(u))&&(B=u.g[B.toString()],u=-1,B&&(u=tn(B,f,m,O)),(f=u>-1?B[u]:null)&&qn(f))}function qn(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[qt])Ja(B.i,u);else{var f=u.type,m=u.proxy;B.removeEventListener?B.removeEventListener(f,m,u.capture):B.detachEvent?B.detachEvent(Dn(f),m):B.addListener&&B.removeListener&&B.removeListener(m),(f=Me(B))?(Ja(f,u),f.h==0&&(f.src=null,B[Kt]=null)):us(u)}}}function Dn(u){return u in dn?dn[u]:dn[u]="on"+u}function $t(u,B){if(u.da)u=!0;else{B=new Et(B,this);let f=u.listener,m=u.ha||u.src;u.fa&&qn(u),u=f.call(m,B)}return u}function Me(u){return u=u[Kt],u instanceof Hn?u:null}var za="__closure_events_fn_"+(Math.random()*1e9>>>0);function Kn(u){return typeof u=="function"?u:(u[za]||(u[za]=function(B){return u.handleEvent(B)}),u[za])}function _e(){v.call(this),this.i=new Hn(this),this.M=this,this.G=null}d(_e,v),_e.prototype[qt]=!0,_e.prototype.removeEventListener=function(u,B,f,m){Ti(this,u,B,f,m)};function ut(u,B){var f,m=u.G;if(m)for(f=[];m;m=m.G)f.push(m);if(u=u.M,m=B.type||B,typeof B=="string")B=new A(B,u);else if(B instanceof A)B.target=B.target||u;else{var O=B;B=new A(m,u),pr(B,O)}O=!0;let G,ne;if(f)for(ne=f.length-1;ne>=0;ne--)G=B.g=f[ne],O=gr(G,m,!0,B)&&O;if(G=B.g=u,O=gr(G,m,!0,B)&&O,O=gr(G,m,!1,B)&&O,f)for(ne=0;ne<f.length;ne++)G=B.g=f[ne],O=gr(G,m,!1,B)&&O}_e.prototype.N=function(){if(_e.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let m=0;m<f.length;m++)us(f[m]);delete u.g[B],u.h--}}this.G=null},_e.prototype.J=function(u,B,f,m){return this.i.add(String(u),B,!1,f,m)},_e.prototype.K=function(u,B,f,m){return this.i.add(String(u),B,!0,f,m)};function gr(u,B,f,m){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let O=!0;for(let G=0;G<B.length;++G){let ne=B[G];if(ne&&!ne.da&&ne.capture==f){let De=ne.listener,rt=ne.ha||ne.src;ne.fa&&Ja(u.i,ne),O=De.call(rt,m)!==!1&&O}}return O&&!m.defaultPrevented}function Wa(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function ec(u){u.g=Wa(()=>{u.g=null,u.i&&(u.i=!1,ec(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class pB extends v{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:ec(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function I(u){v.call(this),this.h=u,this.g={}}d(I,v);var F=[];function V(u){dr(u.g,function(B,f){this.g.hasOwnProperty(f)&&qn(B)},u),u.g={}}I.prototype.N=function(){I.Z.N.call(this),V(this)},I.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var w=a.JSON.stringify,P=a.JSON.parse,J=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function X(){}function me(){}var re={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function ae(){A.call(this,"d")}d(ae,A);function $e(){A.call(this,"c")}d($e,A);var Xe={},Fe=null;function Je(){return Fe=Fe||new _e}Xe.Ia="serverreachability";function tc(u){A.call(this,Xe.Ia,u)}d(tc,A);function Qa(u){let B=Je();ut(B,new tc(B))}Xe.STAT_EVENT="statevent";function wC(u,B){A.call(this,Xe.STAT_EVENT,u),this.stat=B}d(wC,A);function Ot(u){let B=Je();ut(B,new wC(B,u))}Xe.Ja="timingevent";function DC(u,B){A.call(this,Xe.Ja,u),this.size=B}d(DC,A);function Ya(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function Xa(){this.g=!0}Xa.prototype.ua=function(){this.g=!1};function NT(u,B,f,m,O,G){u.info(function(){if(u.g)if(G){var ne="",De=G.split("&");for(let Le=0;Le<De.length;Le++){var rt=De[Le].split("=");if(rt.length>1){let ct=rt[0];rt=rt[1];let Tn=ct.split("_");ne=Tn.length>=2&&Tn[1]=="type"?ne+(ct+"="+rt+"&"):ne+(ct+"=redacted&")}}}else ne=null;else ne=G;return"XMLHTTP REQ ("+m+") [attempt "+O+"]: "+B+`
`+f+`
`+ne})}function OT(u,B,f,m,O,G,ne){u.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+O+"]: "+B+`
`+f+`
`+G+" "+ne})}function bi(u,B,f,m){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+xT(u,f)+(m?" "+m:"")})}function kT(u,B){u.info(function(){return"TIMEOUT: "+B})}Xa.prototype.info=function(){};function xT(u,B){if(!u.g)return B;if(!B)return null;try{let G=JSON.parse(B);if(G){for(u=0;u<G.length;u++)if(Array.isArray(G[u])){var f=G[u];if(!(f.length<2)){var m=f[1];if(Array.isArray(m)&&!(m.length<1)){var O=m[0];if(O!="noop"&&O!="stop"&&O!="close")for(let ne=1;ne<m.length;ne++)m[ne]=""}}}}return w(G)}catch{return B}}var nc={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},IC={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},TC;function gB(){}d(gB,X),gB.prototype.g=function(){return new XMLHttpRequest},TC=new gB;function Za(u){return encodeURIComponent(String(u))}function FT(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function mr(u,B,f,m){this.j=u,this.i=B,this.l=f,this.S=m||1,this.V=new I(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new bC}function bC(){this.i=null,this.g="",this.h=!1}var AC={},mB={};function CB(u,B,f){u.M=1,u.A=sc(In(B)),u.u=f,u.R=!0,vC(u,null)}function vC(u,B){u.F=Date.now(),rc(u),u.B=In(u.A);var f=u.B,m=u.S;Array.isArray(m)||(m=[String(m)]),UC(f.i,"t",m),u.C=0,f=u.j.L,u.h=new bC,u.g=iE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new pB(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,m=u.ba;var O="readystatechange";Array.isArray(O)||(O&&(F[0]=O.toString()),O=F);for(let G=0;G<O.length;G++){let ne=jn(f,O[G],m||B.handleEvent,!1,B.h||B);if(!ne)break;B.g[ne.key]=ne}B=u.J?fr(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),Qa(),NT(u.i,u.v,u.B,u.l,u.S,u.u)}mr.prototype.ba=function(u){u=u.target;let B=this.O;B&&_r(u)==3?B.j():this.Y(u)},mr.prototype.Y=function(u){try{if(u==this.g)e:{let De=_r(this.g),rt=this.g.ya(),Le=this.g.ca();if(!(De<3)&&(De!=3||this.g&&(this.h.h||this.g.la()||zC(this.g)))){this.K||De!=4||rt==7||(rt==8||Le<=0?Qa(3):Qa(2)),EB(this);var B=this.g.ca();this.X=B;var f=LT(this);if(this.o=B==200,OT(this.i,this.v,this.B,this.l,this.S,De,B),this.o){if(this.U&&!this.L){t:{if(this.g){var m,O=this.g;if((m=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(m)){var G=m;break t}}G=null}if(u=G)bi(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,_B(this,u);else{this.o=!1,this.m=3,Ot(12),cs(this),eo(this);break e}}if(this.R){u=!0;let ct;for(;!this.K&&this.C<f.length;)if(ct=VT(this,f),ct==mB){De==4&&(this.m=4,Ot(14),u=!1),bi(this.i,this.l,null,"[Incomplete Response]");break}else if(ct==AC){this.m=4,Ot(15),bi(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else bi(this.i,this.l,ct,null),_B(this,ct);if(SC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),De!=4||f.length!=0||this.h.h||(this.m=1,Ot(16),u=!1),this.o=this.o&&u,!u)bi(this.i,this.l,f,"[Invalid Chunked Response]"),cs(this),eo(this);else if(f.length>0&&!this.W){this.W=!0;var ne=this.j;ne.g==this&&ne.aa&&!ne.P&&(ne.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),AB(ne),ne.P=!0,Ot(11))}}else bi(this.i,this.l,f,null),_B(this,f);De==4&&cs(this),this.o&&!this.K&&(De==4?tE(this.j,this):(this.o=!1,rc(this)))}else XT(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,Ot(12)):(this.m=0,Ot(13)),cs(this),eo(this)}}}catch{}};function LT(u){if(!SC(u))return u.g.la();let B=zC(u.g);if(B==="")return"";let f="",m=B.length,O=_r(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return cs(u),eo(u),"";u.h.i=new a.TextDecoder}for(let G=0;G<m;G++)u.h.h=!0,f+=u.h.i.decode(B[G],{stream:!(O&&G==m-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function SC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function VT(u,B){var f=u.C,m=B.indexOf(`
`,f);return m==-1?mB:(f=Number(B.substring(f,m)),isNaN(f)?AC:(m+=1,m+f>B.length?mB:(B=B.slice(m,m+f),u.C=m+f,B)))}mr.prototype.cancel=function(){this.K=!0,cs(this)};function rc(u){u.T=Date.now()+u.H,RC(u,u.H)}function RC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Ya(l(u.aa,u),B)}function EB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}mr.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(kT(this.i,this.B),this.M!=2&&(Qa(),Ot(17)),cs(this),this.m=2,eo(this)):RC(this,this.T-u)};function eo(u){u.j.I==0||u.K||tE(u.j,u)}function cs(u){EB(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,V(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function _B(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||yB(f.h,u))){if(!u.L&&yB(f.h,u)&&f.I==3){try{var m=f.Ba.g.parse(B)}catch{m=null}if(Array.isArray(m)&&m.length==3){var O=m;if(O[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)lc(f),uc(f);else break e;bB(f),Ot(18)}}else f.xa=O[1],0<f.xa-f.K&&O[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Ya(l(f.Va,f),6e3));OC(f.h)<=1&&f.ta&&(f.ta=void 0)}else hs(f,11)}else if((u.L||f.g==u)&&lc(f),!T(B))for(O=f.Ba.g.parse(B),B=0;B<O.length;B++){let Le=O[B],ct=Le[0];if(!(ct<=f.K))if(f.K=ct,Le=Le[1],f.I==2)if(Le[0]=="c"){f.M=Le[1],f.ba=Le[2];let Tn=Le[3];Tn!=null&&(f.ka=Tn,f.j.info("VER="+f.ka));let Bs=Le[4];Bs!=null&&(f.za=Bs,f.j.info("SVER="+f.za));let yr=Le[5];yr!=null&&typeof yr=="number"&&yr>0&&(m=1.5*yr,f.O=m,f.j.info("backChannelRequestTimeoutMs_="+m)),m=f;let wr=u.g;if(wr){let Bc=wr.g?wr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Bc){var G=m.h;G.g||Bc.indexOf("spdy")==-1&&Bc.indexOf("quic")==-1&&Bc.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(wB(G,G.h),G.h=null))}if(m.G){let vB=wr.g?wr.g.getResponseHeader("X-HTTP-Session-Id"):null;vB&&(m.wa=vB,He(m.J,m.G,vB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),m=f;var ne=u;if(m.na=sE(m,m.L?m.ba:null,m.W),ne.L){kC(m.h,ne);var De=ne,rt=m.O;rt&&(De.H=rt),De.D&&(EB(De),rc(De)),m.g=ne}else ZC(m);f.i.length>0&&cc(f)}else Le[0]!="stop"&&Le[0]!="close"||hs(f,7);else f.I==3&&(Le[0]=="stop"||Le[0]=="close"?Le[0]=="stop"?hs(f,7):TB(f):Le[0]!="noop"&&f.l&&f.l.qa(Le),f.A=0)}}Qa(4)}catch{}}var MT=class{constructor(u,B){this.g=u,this.map=B}};function PC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function NC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function OC(u){return u.h?1:u.g?u.g.size:0}function yB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function wB(u,B){u.g?u.g.add(B):u.h=B}function kC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}PC.prototype.cancel=function(){if(this.i=xC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function xC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return E(u.i)}var FC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function GT(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let m=u[f].indexOf("="),O,G=null;m>=0?(O=u[f].substring(0,m),G=u[f].substring(m+1)):O=u[f],B(O,G?decodeURIComponent(G.replace(/\+/g," ")):"")}}}function Cr(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof Cr?(this.l=u.l,to(this,u.j),this.o=u.o,this.g=u.g,no(this,u.u),this.h=u.h,DB(this,HC(u.i)),this.m=u.m):u&&(B=String(u).match(FC))?(this.l=!1,to(this,B[1]||"",!0),this.o=ro(B[2]||""),this.g=ro(B[3]||"",!0),no(this,B[4]),this.h=ro(B[5]||"",!0),DB(this,B[6]||"",!0),this.m=ro(B[7]||"")):(this.l=!1,this.i=new io(null,this.l))}Cr.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(so(B,LC,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(so(B,LC,!0),"@"),u.push(Za(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(so(f,f.charAt(0)=="/"?jT:HT,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",so(f,KT)),u.join("")},Cr.prototype.resolve=function(u){let B=In(this),f=!!u.j;f?to(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var m=u.h;if(f)no(B,u.u);else if(f=!!u.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var O=B.h.lastIndexOf("/");O!=-1&&(m=B.h.slice(0,O+1)+m)}if(O=m,O==".."||O==".")m="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){m=O.lastIndexOf("/",0)==0,O=O.split("/");let G=[];for(let ne=0;ne<O.length;){let De=O[ne++];De=="."?m&&ne==O.length&&G.push(""):De==".."?((G.length>1||G.length==1&&G[0]!="")&&G.pop(),m&&ne==O.length&&G.push("")):(G.push(De),m=!0)}m=G.join("/")}else m=O}return f?B.h=m:f=u.i.toString()!=="",f?DB(B,HC(u.i)):f=!!u.m,f&&(B.m=u.m),B};function In(u){return new Cr(u)}function to(u,B,f){u.j=f?ro(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function no(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function DB(u,B,f){B instanceof io?(u.i=B,$T(u.i,u.l)):(f||(B=so(B,qT)),u.i=new io(B,u.l))}function He(u,B,f){u.i.set(B,f)}function sc(u){return He(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function ro(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function so(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,UT),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function UT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var LC=/[#\/\?@]/g,HT=/[#\?:]/g,jT=/[#\?]/g,qT=/[#\?@]/g,KT=/#/g;function io(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function ls(u){u.g||(u.g=new Map,u.h=0,u.i&&GT(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=io.prototype,r.add=function(u,B){ls(this),this.i=null,u=Ai(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function VC(u,B){ls(u),B=Ai(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function MC(u,B){return ls(u),B=Ai(u,B),u.g.has(B)}r.forEach=function(u,B){ls(this),this.g.forEach(function(f,m){f.forEach(function(O){u.call(B,O,m,this)},this)},this)};function GC(u,B){ls(u);let f=[];if(typeof B=="string")MC(u,B)&&(f=f.concat(u.g.get(Ai(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return ls(this),this.i=null,u=Ai(this,u),MC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=GC(this,u),u.length>0?String(u[0]):B):B};function UC(u,B,f){VC(u,B),f.length>0&&(u.i=null,u.g.set(Ai(u,B),E(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let m=0;m<B.length;m++){var f=B[m];let O=Za(f);f=GC(this,f);for(let G=0;G<f.length;G++){let ne=O;f[G]!==""&&(ne+="="+Za(f[G])),u.push(ne)}}return this.i=u.join("&")};function HC(u){let B=new io;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Ai(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function $T(u,B){B&&!u.j&&(ls(u),u.i=null,u.g.forEach(function(f,m){let O=m.toLowerCase();m!=O&&(VC(this,m),UC(this,O,f))},u)),u.j=B}function JT(u,B){let f=new Xa;if(a.Image){let m=new Image;m.onload=h(Er,f,"TestLoadImage: loaded",!0,B,m),m.onerror=h(Er,f,"TestLoadImage: error",!1,B,m),m.onabort=h(Er,f,"TestLoadImage: abort",!1,B,m),m.ontimeout=h(Er,f,"TestLoadImage: timeout",!1,B,m),a.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=u}else B(!1)}function zT(u,B){let f=new Xa,m=new AbortController,O=setTimeout(()=>{m.abort(),Er(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:m.signal}).then(G=>{clearTimeout(O),G.ok?Er(f,"TestPingServer: ok",!0,B):Er(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(O),Er(f,"TestPingServer: error",!1,B)})}function Er(u,B,f,m,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),m(f)}catch{}}function WT(){this.g=new J}function ic(u){this.i=u.Sb||null,this.h=u.ab||!1}d(ic,X),ic.prototype.g=function(){return new ac(this.i,this.h)};function ac(u,B){_e.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ac,_e),r=ac.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,oo(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ao(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,oo(this)),this.g&&(this.readyState=3,oo(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;jC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function jC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?ao(this):oo(this),this.readyState==3&&jC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,ao(this))},r.Na=function(u){this.g&&(this.response=u,ao(this))},r.ga=function(){this.g&&ao(this)};function ao(u){u.readyState=4,u.l=null,u.j=null,u.B=null,oo(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function oo(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(ac.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function qC(u){let B="";return dr(u,function(f,m){B+=m,B+=":",B+=f,B+=`\r
`}),B}function IB(u,B,f){e:{for(m in f){var m=!1;break e}m=!0}m||(f=qC(f),typeof u=="string"?f!=null&&Za(f):He(u,B,f))}function qe(u){_e.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(qe,_e);var QT=/^https?$/i,YT=["POST","PUT"];r=qe.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():TC.g(),this.g.onreadystatechange=p(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(G){KC(this,G);return}if(u=f||"",f=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var O in m)f.set(O,m[O]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let G of m.keys())f.set(G,m.get(G));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(f.keys()).find(G=>G.toLowerCase()=="content-type"),O=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(YT,B,void 0)>=0)||m||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[G,ne]of f)this.g.setRequestHeader(G,ne);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(G){KC(this,G)}};function KC(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,$C(u),oc(u)}function $C(u){u.A||(u.A=!0,ut(u,"complete"),ut(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,ut(this,"complete"),ut(this,"abort"),oc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),oc(this,!0)),qe.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?JC(this):this.Xa())},r.Xa=function(){JC(this)};function JC(u){if(u.h&&typeof i<"u"){if(u.v&&_r(u)==4)setTimeout(u.Ca.bind(u),0);else if(ut(u,"readystatechange"),_r(u)==4){u.h=!1;try{let G=u.ca();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var m;if(m=G===0){let ne=String(u.D).match(FC)[1]||null;!ne&&a.self&&a.self.location&&(ne=a.self.location.protocol.slice(0,-1)),m=!QT.test(ne?ne.toLowerCase():"")}f=m}if(f)ut(u,"complete"),ut(u,"success");else{u.o=6;try{var O=_r(u)>2?u.g.statusText:""}catch{O=""}u.l=O+" ["+u.ca()+"]",$C(u)}}finally{oc(u)}}}}function oc(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||ut(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function _r(u){return u.g?u.g.readyState:0}r.ca=function(){try{return _r(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),P(B)}};function zC(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function XT(u){let B={};u=(u.g&&_r(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<u.length;m++){if(T(u[m]))continue;var f=FT(u[m]);let O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let G=B[O]||[];B[O]=G,G.push(f)}Xu(B,function(m){return m.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function uo(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function WC(u){this.za=0,this.i=[],this.j=new Xa,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=uo("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=uo("baseRetryDelayMs",5e3,u),this.Za=uo("retryDelaySeedMs",1e4,u),this.Ta=uo("forwardChannelMaxRetries",2,u),this.va=uo("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new PC(u&&u.concurrentRequestLimit),this.Ba=new WT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=WC.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,m){Ot(0),this.W=u,this.H=B||{},f&&m!==void 0&&(this.H.OSID=f,this.H.OAID=m),this.F=this.X,this.J=sE(this,null,this.W),cc(this)};function TB(u){if(QC(u),u.I==3){var B=u.V++,f=In(u.J);if(He(f,"SID",u.M),He(f,"RID",B),He(f,"TYPE","terminate"),co(u,f),B=new mr(u,u.j,B),B.M=2,B.A=sc(In(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=iE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),rc(B)}rE(u)}function uc(u){u.g&&(AB(u),u.g.cancel(),u.g=null)}function QC(u){uc(u),u.v&&(a.clearTimeout(u.v),u.v=null),lc(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function cc(u){if(!NC(u.h)&&!u.m){u.m=!0;var B=u.Ea;Ee||y(),de||(Ee(),de=!0),b.add(B,u),u.D=0}}function ZT(u,B){return OC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Ya(l(u.Ea,u,B),nE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let O=new mr(this,this.j,u),G=this.o;if(this.U&&(G?(G=fr(G),pr(G,this.U)):G=this.U),this.u!==null||this.R||(O.J=G,G=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var m=this.i[f];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(B+=m,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=XC(this,O,B),f=In(this.J),He(f,"RID",u),He(f,"CVER",22),this.G&&He(f,"X-HTTP-Session-Id",this.G),co(this,f),G&&(this.R?B="headers="+Za(qC(G))+"&"+B:this.u&&IB(f,this.u,G)),wB(this.h,O),this.Ra&&He(f,"TYPE","init"),this.S?(He(f,"$req",B),He(f,"SID","null"),O.U=!0,CB(O,f,null)):CB(O,f,B),this.I=2}}else this.I==3&&(u?YC(this,u):this.i.length==0||NC(this.h)||YC(this))};function YC(u,B){var f;B?f=B.l:f=u.V++;let m=In(u.J);He(m,"SID",u.M),He(m,"RID",f),He(m,"AID",u.K),co(u,m),u.u&&u.o&&IB(m,u.u,u.o),f=new mr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=XC(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),wB(u.h,f),CB(f,m,B)}function co(u,B){u.H&&dr(u.H,function(f,m){He(B,m,f)}),u.l&&dr({},function(f,m){He(B,m,f)})}function XC(u,B,f){f=Math.min(u.i.length,f);let m=u.l?l(u.l.Ka,u.l,u):null;e:{var O=u.i;let De=-1;for(;;){let rt=["count="+f];De==-1?f>0?(De=O[0].g,rt.push("ofs="+De)):De=0:rt.push("ofs="+De);let Le=!0;for(let ct=0;ct<f;ct++){var G=O[ct].g;let Tn=O[ct].map;if(G-=De,G<0)De=Math.max(0,O[ct].g-100),Le=!1;else try{G="req"+G+"_"||"";try{var ne=Tn instanceof Map?Tn:Object.entries(Tn);for(let[Bs,yr]of ne){let wr=yr;o(yr)&&(wr=w(yr)),rt.push(G+Bs+"="+encodeURIComponent(wr))}}catch(Bs){throw rt.push(G+"type="+encodeURIComponent("_badmap")),Bs}}catch{m&&m(Tn)}}if(Le){ne=rt.join("&");break e}}ne=void 0}return u=u.i.splice(0,f),B.G=u,ne}function ZC(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;Ee||y(),de||(Ee(),de=!0),b.add(B,u),u.A=0}}function bB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Ya(l(u.Da,u),nE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,eE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Ya(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Ot(10),uc(this),eE(this))};function AB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function eE(u){u.g=new mr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=In(u.na);He(B,"RID","rpc"),He(B,"SID",u.M),He(B,"AID",u.K),He(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&He(B,"TO",u.ia),He(B,"TYPE","xmlhttp"),co(u,B),u.u&&u.o&&IB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=sc(In(B)),f.u=null,f.R=!0,vC(f,u)}r.Va=function(){this.C!=null&&(this.C=null,uc(this),bB(this),Ot(19))};function lc(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function tE(u,B){var f=null;if(u.g==B){lc(u),AB(u),u.g=null;var m=2}else if(yB(u.h,B))f=B.G,kC(u.h,B),m=1;else return;if(u.I!=0){if(B.o)if(m==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var O=u.D;m=Je(),ut(m,new DC(m,f)),cc(u)}else ZC(u);else if(O=B.m,O==3||O==0&&B.X>0||!(m==1&&ZT(u,B)||m==2&&bB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),O){case 1:hs(u,5);break;case 4:hs(u,10);break;case 3:hs(u,6);break;default:hs(u,2)}}}function nE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function hs(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),m=u.Ua;let O=!m;m=new Cr(m||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||to(m,"https"),sc(m),O?JT(m.toString(),f):zT(m.toString(),f)}else Ot(2);u.I=0,u.l&&u.l.pa(B),rE(u),QC(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Ot(2)):(this.j.info("Failed to ping google.com"),Ot(1))};function rE(u){if(u.I=0,u.ja=[],u.l){let B=xC(u.h);(B.length!=0||u.i.length!=0)&&(g(u.ja,B),g(u.ja,u.i),u.h.i.length=0,E(u.i),u.i.length=0),u.l.oa()}}function sE(u,B,f){var m=f instanceof Cr?In(f):new Cr(f);if(m.g!="")B&&(m.g=B+"."+m.g),no(m,m.u);else{var O=a.location;m=O.protocol,B=B?B+"."+O.hostname:O.hostname,O=+O.port;let G=new Cr(null);m&&to(G,m),B&&(G.g=B),O&&no(G,O),f&&(G.h=f),m=G}return f=u.G,B=u.wa,f&&B&&He(m,f,B),He(m,"VER",u.ka),co(u,m),m}function iE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new qe(new ic({ab:f})):new qe(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function aE(){}r=aE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function hc(){}hc.prototype.g=function(u,B){return new Jt(u,B)};function Jt(u,B){_e.call(this),this.g=new WC(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!T(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!T(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new vi(this)}d(Jt,_e),Jt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Jt.prototype.close=function(){TB(this.g)},Jt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=w(u),u=f);B.i.push(new MT(B.Ya++,u)),B.I==3&&cc(B)},Jt.prototype.N=function(){this.g.l=null,delete this.j,TB(this.g),delete this.g,Jt.Z.N.call(this)};function oE(u){ae.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(oE,ae);function uE(){$e.call(this),this.status=1}d(uE,$e);function vi(u){this.g=u}d(vi,aE),vi.prototype.ra=function(){ut(this.g,"a")},vi.prototype.qa=function(u){ut(this.g,new oE(u))},vi.prototype.pa=function(u){ut(this.g,new uE)},vi.prototype.oa=function(){ut(this.g,"b")},hc.prototype.createWebChannel=hc.prototype.g,Jt.prototype.send=Jt.prototype.o,Jt.prototype.open=Jt.prototype.m,Jt.prototype.close=Jt.prototype.close,Gd=Yn.createWebChannelTransport=function(){return new hc},Md=Yn.getStatEventTarget=function(){return Je()},Vd=Yn.Event=Xe,el=Yn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},nc.NO_ERROR=0,nc.TIMEOUT=8,nc.HTTP_ERROR=6,ko=Yn.ErrorCode=nc,IC.COMPLETE="complete",Ld=Yn.EventType=IC,me.EventType=re,re.OPEN="a",re.CLOSE="b",re.ERROR="c",re.MESSAGE="d",_e.prototype.listen=_e.prototype.J,Vi=Yn.WebChannel=me,gv=Yn.FetchXmlHttpFactory=ic,qe.prototype.listenOnce=qe.prototype.K,qe.prototype.getLastError=qe.prototype.Ha,qe.prototype.getLastErrorCode=qe.prototype.ya,qe.prototype.getStatus=qe.prototype.ca,qe.prototype.getResponseJson=qe.prototype.La,qe.prototype.getResponseText=qe.prototype.la,qe.prototype.send=qe.prototype.ea,qe.prototype.setWithCredentials=qe.prototype.Fa,Fd=Yn.XhrIo=qe}).apply(typeof Zc<"u"?Zc:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var j=class Ts{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Ts.CLASS_NL|Ts.DOT_NL;static PERL=Ts.CLASS_NL|Ts.ONE_LINE|Ts.PERL_X|Ts.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},_t={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Vo=128,$d=new Int32Array(Vo),Jd=new Int32Array(Vo),tl=65535;for(let r=0;r<Vo;r++)r>=97&&r<=122?$d[r]=r-32:$d[r]=r,r>=65&&r<=90?Jd[r]=r+32:Jd[r]=r;var q=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Vo)return $d[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>tl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>tl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Vo)return Jd[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>tl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>tl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},C=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},mv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Iy=new Uint8Array(256);for(let r=0;r<64;r++)Iy[mv.charCodeAt(r)]=r;var Ty=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Iy[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},_=(r,e)=>{let t=Ty(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},Cv=r=>{let e=Ty(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},nl=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},kt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=Cv("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new C(_("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new nl({C:()=>new C(_("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(_("AfgDgB",!0)),Cf:()=>new C(_("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(_("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(_("gg2B--B",!0)),L:()=>new C(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(_("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(_("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(_("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(_("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(_("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(_("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(_("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(_("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(_("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(_("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(_("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(_("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(_("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(_("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(_("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(_("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(_("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(_("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(_("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(_("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(_("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(_("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(_("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(_("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(_("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(_("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(_("ohIA",!0)),Zp:()=>new C(_("phIA",!0)),Zs:()=>new C(_("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(_("wBJIFbF",!0)),Alphabetic:()=>new C(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(_("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(_("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(_("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(_("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(_("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(_("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(_("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(_("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(_("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(_("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(_("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(_("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new nl({Adlam:()=>new C(_("go6DrCFJFB",!0)),Ahom:()=>new C(_("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(_("ggxCmS",!0)),Arabic:()=>new C(_("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(_("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(_("g4iC1BEG",!0)),Balinese:()=>new C(_("g4GsCCxB",!0)),Bamum:()=>new C(_("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(_("w26CdDF",!0)),Batak:()=>new C(_("g+GzBJD",!0)),Bengali:()=>new C(_("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(_("g17CYDY",!0)),Bhaiksuki:()=>new C(_("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(_("qXB6wLqBxDf",!0)),Brahmi:()=>new C(_("ggkCtCFjBKA",!0)),Braille:()=>new C(_("ggK-H",!0)),Buginese:()=>new C(_("gwGbDB",!0)),Buhid:()=>new C(_("g6FT",!0)),Canadian_Aboriginal:()=>new C(_("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(_("g1gCwB",!0)),Caucasian_Albanian:()=>new C(_("wphCzBMA",!0)),Chakma:()=>new C(_("gokC0BCR",!0)),Cham:()=>new C(_("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(_("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(_("w9jCb",!0)),Common:()=>new C(_("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(_("ifNxkKzDGG",!0)),Cuneiform:()=>new C(_("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(_("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(_("w8rCiD",!0)),Cyrillic:()=>new C(_("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(_("gghCvC",!0)),Devanagari:()=>new C(_("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(_("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(_("ggmC7B",!0)),Duployan:()=>new C(_("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(_("ggsC1iBL68D",!0)),Elbasan:()=>new C(_("gohCnB",!0)),Elymaic:()=>new C(_("g-jCW",!0)),Ethiopic:()=>new C(_("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(_("gqjClBEcJB",!0)),Georgian:()=>new C(_("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(_("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(_("w5gCa",!0)),Grantha:()=>new C(_("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(_("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(_("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(_("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(_("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(_("go4C5B",!0)),Han:()=>new C(_("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(_("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(_("gojCnBJJ",!0)),Hanunoo:()=>new C(_("g5FU",!0)),Hatran:()=>new C(_("gniCSCBGE",!0)),Hebrew:()=>new C(_("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(_("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(_("giiCVCI",!0)),Inherited:()=>new C(_("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(_("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(_("g6iCVDH",!0)),Javanese:()=>new C(_("gsqBtCDJFB",!0)),Kaithi:()=>new C(_("gkkCiCLA",!0)),Kannada:()=>new C(_("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(_("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(_("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(_("goqBtBCA",!0)),Kharoshthi:()=>new C(_("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(_("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(_("g8F9CDJHJnPf",!0)),Khojki:()=>new C(_("gwkCRCuB",!0)),Khudawadi:()=>new C(_("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(_("gq7C5B",!0)),Lao:()=>new C(_("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(_("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(_("ggH3BEOEC",!0)),Limbu:()=>new C(_("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(_("gwhC2JKVLH",!0)),Linear_B:()=>new C(_("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(_("wmpBvBx1eA",!0)),Lycian:()=>new C(_("g0gCc",!0)),Lydian:()=>new C(_("gpiCZGA",!0)),Mahajani:()=>new C(_("wqkCmB",!0)),Makasar:()=>new C(_("g3nCY",!0)),Malayalam:()=>new C(_("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(_("giCbDA",!0)),Manichaean:()=>new C(_("g2iCmBFL",!0)),Marchen:()=>new C(_("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(_("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(_("gy7C6C",!0)),Meetei_Mayek:()=>new C(_("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(_("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(_("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(_("gsiCf",!0)),Miao:()=>new C(_("g47CqCF4BIQ",!0)),Modi:()=>new C(_("gwlCkCMJ",!0)),Mongolian:()=>new C(_("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(_("gy6CeCJFB",!0)),Multani:()=>new C(_("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(_("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(_("gkiCeJI",!0)),Nag_Mundari:()=>new C(_("wm5DpB",!0)),Nandinagari:()=>new C(_("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(_("gsGrBFZHKEB",!0)),Newa:()=>new C(_("gglC7CCE",!0)),Nko:()=>new C(_("g+B6BDC",!0)),Nushu:()=>new C(_("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(_("go4DsBENDJFB",!0)),Ogham:()=>new C(_("g0Fc",!0)),Ol_Chiki:()=>new C(_("wiHvB",!0)),Ol_Onal:()=>new C(_("wu5DqBFA",!0)),Old_Hungarian:()=>new C(_("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(_("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(_("g0iCf",!0)),Old_Permic:()=>new C(_("w6gCqB",!0)),Old_Persian:()=>new C(_("g9gCjBFN",!0)),Old_Sogdian:()=>new C(_("g4jCnB",!0)),Old_South_Arabian:()=>new C(_("gziCf",!0)),Old_Turkic:()=>new C(_("ggjCoC",!0)),Old_Uyghur:()=>new C(_("w7jCZ",!0)),Oriya:()=>new C(_("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(_("wlhCjBFjB",!0)),Osmanya:()=>new C(_("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(_("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(_("gjiCf",!0)),Pau_Cin_Hau:()=>new C(_("g2mC4B",!0)),Phags_Pa:()=>new C(_("giqB3B",!0)),Phoenician:()=>new C(_("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(_("g8iCRIDNG",!0)),Rejang:()=>new C(_("wpqBjBMA",!0)),Runic:()=>new C(_("g1FqCEK",!0)),Samaritan:()=>new C(_("ggCtBDO",!0)),Saurashtra:()=>new C(_("gkqBlCJL",!0)),Sharada:()=>new C(_("gskC-ChsCH",!0)),Shavian:()=>new C(_("wihCvB",!0)),Siddham:()=>new C(_("gslC1BDlB",!0)),Sidetic:()=>new C(_("gqiCZ",!0)),SignWriting:()=>new C(_("gg2DrUQECO",!0)),Sinhala:()=>new C(_("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(_("w5jCpB",!0)),Sora_Sompeng:()=>new C(_("wmkCYIJ",!0)),Soyombo:()=>new C(_("wymCyC",!0)),Sundanese:()=>new C(_("g8G-BhIH",!0)),Sunuwar:()=>new C(_("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(_("ggqBsB",!0)),Syriac:()=>new C(_("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(_("g4FVKA",!0)),Tagbanwa:()=>new C(_("g7FMCCCB",!0)),Tai_Le:()=>new C(_("wqGdDE",!0)),Tai_Tham:()=>new C(_("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(_("g0qBiCZE",!0)),Tai_Yo:()=>new C(_("g25DeCVJB",!0)),Takri:()=>new C(_("g0lC5BHJ",!0)),Tamil:()=>new C(_("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(_("wz6CuCCJ",!0)),Tangut:()=>new C(_("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(_("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(_("g8BxB",!0)),Thai:()=>new C(_("hwD5BGb",!0)),Tibetan:()=>new C(_("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(_("wpL3BIBPA",!0)),Tirhuta:()=>new C(_("gklCnCJJ",!0)),Todhri:()=>new C(_("guhCzB",!0)),Tolong_Siki:()=>new C(_("wtnCrBFJ",!0)),Toto:()=>new C(_("w04De",!0)),Tulu_Tigalari:()=>new C(_("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(_("g8gCdCA",!0)),Unknown:()=>new C(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(_("gopBrJ",!0)),Vithkuqi:()=>new C(_("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(_("g24D5BGA",!0)),Warang_Citi:()=>new C(_("glmCyCNA",!0)),Yezidi:()=>new C(_("g0jCpBCCDB",!0)),Yi:()=>new C(_("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(_("gwmCnC",!0))});static FOLD_CATEGORIES=new nl({L:()=>new C(_("laA",!0)),LC:()=>new C(_("laA",!0)),Ll:()=>new C(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(_("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(_("5cgBgBlgHAB",!1)),Mn:()=>new C(_("5cgBgBlgHAB",!1)),Emoji:()=>new C(_("8mJA",!0)),Extended_Pictographic:()=>new C(_("8mJA",!0)),Lowercase:()=>new C(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(_("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new nl({Common:()=>new C(_("8cgBgB",!1)),Greek:()=>new C(_("1FwUwU",!1)),Inherited:()=>new C(_("5cgBgBlgHAB",!1))})},Ud=null,se=class Bt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Bt.RUNE_ERROR||e>=Bt.MIN_HIGH_SURROGATE&&e<=Bt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=Bt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Bt.is32(e,t)}static isPrint(e){return e<=Bt.MAX_LATIN1?e>=32&&e<Bt.MAX_ASCII||e>=161&&e!==173:Bt.is(kt.Print,e)}static simpleFold(e){if(kt.CASE_ORBIT.has(e))return kt.CASE_ORBIT.get(e);if(e<=Bt.MAX_ASCII){let t=q.toLowerCase(e);return t!==e?t:q.toUpperCase(e)}return e}static foldOrbits(){if(Ud===null){let e=Array.from(kt.CASE_ORBIT.keys());for(let i=0;i<=Bt.MAX_ASCII;i++)kt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>Bt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=Bt.simpleFold(t[i]);a!==t[i];a=Bt.simpleFold(a))s.push(a)}n[t.length]=s.length,Ud={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return Ud}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Bt.MAX_ASCII&&t<=Bt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Bt.simpleFold(e);n!==e;n=Bt.simpleFold(n))if(n===t)return!0;return!1}},Mo=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Re=class extends Mo{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Fo=class extends Mo{constructor(r){super(r),this.name="RE2JSCompileException"}},Mt=class extends Mo{constructor(r){super(r),this.name="RE2JSGroupException"}},by=class extends Mo{constructor(r){super(r),this.name="RE2JSFlagsException"}},ul=class extends Mo{constructor(r){super(r),this.name="RE2JSInternalException"}},Xd=256,Ay=new Uint8Array(Xd);for(let r=0;r<Xd;r++)Ay[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var Hd=null,jd=null,K=class Se{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Se.typeName(e)}static checkPattern(e){if(!Se.isString(e))throw new TypeError(`The pattern must be a string, not ${Se.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Se.checkInput(e),!Se.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Se.isString(e)&&!Se.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Se.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Se.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Se.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Se.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Se.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Se.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Se.isString(e))throw new TypeError(`${t} must be a string, not ${Se.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Se.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Se.typeName(e)}`)}static checkFlags(e){let t=_t.MULTILINE|_t.DOTALL|_t.CASE_INSENSITIVE|_t.DISABLE_UNICODE_GROUPS|_t.LONGEST_MATCH|_t.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new by("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return q.CODES[0]<=e&&e<=q.CODES[9]||q.CODES.a<=e&&e<=q.CODES.z||q.CODES.A<=e&&e<=q.CODES.Z}static unhex(e){return q.CODES[0]<=e&&e<=q.CODES[9]?e-q.CODES[0]:q.CODES.a<=e&&e<=q.CODES.f?e-q.CODES.a+10:q.CODES.A<=e&&e<=q.CODES.F?e-q.CODES.A+10:-1}static escapeRune(e){let t="";if(se.isPrint(e))Se.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case q.CODES['"']:t+='\\"';break;case q.CODES["\\"]:t+="\\\\";break;case q.CODES["	"]:t+="\\t";break;case q.CODES[`
`]:t+="\\n";break;case q.CODES["\r"]:t+="\\r";break;case q.CODES["\b"]:t+="\\b";break;case q.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>se.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Xd?Ay[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Se.EMPTY_BEGIN_TEXT|Se.EMPTY_BEGIN_LINE),e===10&&(n|=Se.EMPTY_BEGIN_LINE),t<0&&(n|=Se.EMPTY_END_TEXT|Se.EMPTY_END_LINE),t===10&&(n|=Se.EMPTY_END_LINE),Se.isWordRune(e)!==Se.isWordRune(t)?n|=Se.EMPTY_WORD_BOUNDARY:n|=Se.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Se.checkString(e,"The text to quote"),Se.toText(e).split("").map(t=>Se.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>se.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Hd||(Hd=new TextEncoder),Hd.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===se.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===se.MIN_LOW_SURROGATE?(i=se.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){jd||(jd=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return jd.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-se.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(se.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(se.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},vy=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Rs=class zd{static Encoding=vy(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===zd.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===zd.Encoding.UTF_16}},J_=class extends Rs{constructor(r=null){super(),this.given=r,this.bytes=K.toBytes(r),this.bytes!==null&&K.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return Rs.Encoding.UTF_8}asCharSequence(){return K.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},Ev=class extends Rs{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return Rs.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return K.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Ss=class{static utf16(r){return K.checkStringInput(r),new Ev(K.toText(r))}static utf8(r){return K.checkInput(r),K.isByteArray(r)?new J_(r):new J_(K.stringToUtf8ByteArray(K.toText(r)))}},xt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},_v=class Mi extends xt{static RUNE_ERROR_STEP=se.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),K.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return xt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Mi.RUNE_ERROR_STEP;if(e+n>this.end)return Mi.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return Mi.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return Mi.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Mi.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:se.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:se.RUNE_ERROR}return K.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},yv=class extends xt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return xt.EOF();let e=this.charSequence.charCodeAt(r);if(e<se.MIN_HIGH_SURROGATE||e>se.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=se.MIN_LOW_SURROGATE&&t<=se.MAX_LOW_SURROGATE?(e-se.MIN_HIGH_SURROGATE)*1024+(t-se.MIN_LOW_SURROGATE)+se.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return K.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Ne=class{static fromUTF8(r,e=0,t=r.length,n=t){return new _v(K.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return K.checkStringInput(r),r=K.toText(r),t=t??r.length,new yv(r,e,t,n??t)}},z_=class Sy{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return K.checkString(e,"The text to quote"),e=K.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===q.CODES["\\"]||s===q.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===q.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof Rs?this.resetMatcherInput(t):K.isByteArray(t)?this.resetMatcherInput(Ss.utf8(t)):this.resetMatcherInput(Ss.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=j.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Rs||(K.isByteArray(e)?e=Ss.utf8(e):e=Ss.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(K.isString(e)){e=K.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Mt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(K.isString(e)){e=K.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Mt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(K.isString(e)){e=K.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Mt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Mt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Mt(`Group index out of bounds: ${K.describe(e)}`);if(!this.hasMatch)throw new Mt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Mt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,j.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,j.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Mt(`start index out of bounds: ${K.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Ne.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ne.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,j.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?K.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(K.checkString(e,"The replacement"),e=K.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===q.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Mt("character to be escaped is missing");n=i,i++;continue}if(a===q.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Mt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(q.CODES[0]<=o&&o<=q.CODES[9]){let c=o-q.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<q.CODES[0]||d>q.CODES[9]||c*10+d-q.CODES[0]>this.patternGroupCount)break;c=c*10+d-q.CODES[0]}if(c>this.patternGroupCount)throw new Mt(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===q.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==q.CODES["}"];)c++;if(c>=s)throw new Mt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new Mt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===q.CODES.$)s+="$",i+=2;else if(c===q.CODES["&"])s+=this.group(0),i+=2;else if(c===q.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===q.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let p=this.group(h);p!==null&&(s+=p)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===q.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){K.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":K.toText(e),o=null;if(i){if(this.groupCount()>=Sy.MAX_REPLACER_ARGS)throw new Mt("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},M=class dt{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return dt.RUNE<=e&&e<=dt.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=K.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&j.FOLD_CASE)!==0?se.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&j.FOLD_CASE)!==0?se.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case dt.ALT:return`alt -> ${this.out}, ${this.arg}`;case dt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case dt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case dt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case dt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case dt.FAIL:return"fail";case dt.NOP:return`nop -> ${this.out}`;case dt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case dt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case dt.RUNE:return this.runes===null?"rune <null>":["rune ",dt.escapeRunes(this.runes),(this.arg&j.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case dt.RUNE1:return`rune1 ${dt.escapeRunes(this.runes)} -> ${this.out}`;case dt.RUNE_ANY:return`any -> ${this.out}`;case dt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},W_=class Ry{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Ry.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},wv=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Py=class Wd{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new Wd;return t.prog=e.prog,t.re2=e,t.q0=new W_(t.prog.numInst()),t.q1=new W_(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?K.emptyInts():K.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===K.EMPTY_ALL||(n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,p=this.q1,E=e.step(c),g=E>>3,N=E&7,L=-1,z=0;E!==xt.EOF()&&(E=e.step(c+N),L=E>>3,z=E&7);let ee=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,ee):this.spawnLookbehinds(d,c,ee));;){if(d.mainThreads===0){if((i&K.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==j.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&L!==this.re2.prefixRune&&e.canCheckPrefix()){let Ee=e.index(this.re2,c);if(Ee<0)break;c+=Ee,E=e.step(c),g=E>>3,N=E&7,E=e.step(c+N),L=E>>3,z=E&7,ee=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===j.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,ee)));let Q=c+N;if(ee=e.context(Q),this.step(d,p,c,Q,g,ee,n,c===e.endPos()),N===0||this.ncap===0&&this.matched)break;c+=N,g=L,N=z,g!==-1&&(E=e.step(c+N),L=E>>3,z=E&7);let Be=d;d=p,p=Be}return d.clear(),p.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===K.EMPTY_ALL)return[];if((n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,p=-1,E=0;l!==xt.EOF()&&(l=e.step(i+d),p=l>>3,E=l&7);let g=i===0?K.emptyOpContext(-1,h):e.context(i),N=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((s&K.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&i!==0));){(i===0||n===j.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let L=i+d;g=e.context(L);for(let ee=0;ee<o.size;ee++){let Q=o.densePcs[ee],Be=this.prog.inst[Q];if(Be.op!==M.MATCH&&!M.isRuneOp(Be.op))continue;let Ee=o.threadOf[ee]*this.ncap,de=!1;switch(Be.op){case M.MATCH:if(n===j.ANCHOR_BOTH&&i!==e.endPos())break;N.add(Be.arg);break;case M.RUNE:de=Be.matchRune(h);break;case M.RUNE1:de=h===Be.runes[0];break;case M.RUNE_ANY:de=!0;break;case M.RUNE_ANY_NOT_NL:de=h!==10;break;default:continue}de&&this.add(c,Be.out,L,o.denseCaps,Ee,g)}if(o.clear(),d===0)break;i+=d,h=p,d=E,h!==-1&&(l=e.step(i+d),p=l>>3,E=l&7);let z=o;o=c,c=z}return c.clear(),Array.from(N).sort((L,z)=>L-z)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],p=this.prog.inst[d];if(p.op!==M.MATCH&&!M.isRuneOp(p.op))continue;let E=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[E])continue;let g=!1;switch(p.op){case M.MATCH:if(o===j.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[E+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,E)),l||(e.size=0),this.matched=!0;break;case M.RUNE:g=p.matchRune(i);break;case M.RUNE1:g=i===p.runes[0];break;case M.RUNE_ANY:g=!0;break;case M.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,p.out,s,e.denseCaps,E,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&M.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>Wd.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case M.FAIL:t=0;break;case M.ALT:case M.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case M.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case M.NOP:t=d.out;break;case M.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case M.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case M.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case M.MATCH:case M.RUNE:case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let p=e.threads*this.ncap;e.threadOf[h]=e.threads++,p+this.ncap>e.denseCaps.length&&e.growCaps(p+this.ncap),this.copyCaps(e.denseCaps,p,s,i)}t=0;break;default:throw new ul("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},Dv=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},Q_=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},Y_=(r,e,t,n)=>r.flag===t&&Q_(r.nfaStates,e)&&Q_(r.matchIDs,n),qd=[],xo=-1,rl=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Zd.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Zd=class ft{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===M.LB_WRITE||s===M.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case M.RUNE:case M.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&j.FOLD_CASE)!==0)for(let a=se.simpleFold(i.runes[0]);a!==i.runes[0];a=se.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case M.RUNE_ANY_NOT_NL:t(10,10);break;case M.EMPTY_WIDTH:(i.arg&(K.EMPTY_BEGIN_LINE|K.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(K.EMPTY_WORD_BOUNDARY|K.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(se.MAX_LATIN1+1);for(let s=0;s<=se.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=se.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case M.ALT:case M.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case M.NOP:case M.CAPTURE:s.push(o.out);break;case M.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=Dv(e,t,n),i=this.stateCache.get(s);if(i instanceof rl){if(Y_(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(Y_(i[c],e,t,n))return i[c]}let a=ft.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new rl(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof rl?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:ft.ARRAY_OVERHEAD+ft.ELEMENT_SIZE*t.length;return ft.STATE_OVERHEAD+ft.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof rl?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&ft.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=ft.FLAG_MATCH),i|=s.needflags<<ft.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=ft.TABLE_OVERHEAD+ft.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===j.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===j.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let ee=i[t];if(ee!==null)return ee}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>ft.FLAG_NEED_SHIFT,o=e.flag&ft.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=K.EMPTY_END_LINE,l|=K.EMPTY_BEGIN_LINE),n===xo&&(c|=K.EMPTY_END_LINE|K.EMPTY_END_TEXT);let h=(e.flag&ft.FLAG_LAST_WORD)!==0,d=n!==xo&&K.isWordRune(n);c|=d===h?K.EMPTY_NO_WORD_BOUNDARY:K.EMPTY_WORD_BOUNDARY;let p=e.nfaStates;(c&~o&a)!==0&&(p=this.closure(p,c).pcs);let E=[],g=!1,N=qd;for(let ee=0;ee<p.length;ee++){let Q=this.prog.getInst(p[ee]);Q.op===M.MATCH?(g||(g=!0,N=[]),N.push(Q.arg)):n!==xo&&M.isRuneOp(Q.op)&&Q.matchRune(n)&&E.push(Q.out)}N.length>1&&N.sort((ee,Q)=>ee-Q),s===j.UNANCHORED&&n!==xo&&E.push(this.prog.start);let L=l;g&&(L|=ft.FLAG_MATCH),d&&(L|=ft.FLAG_LAST_WORD);let z=this.makeState(E,L,N);return z===null?null:(i[t]=z,z)}start(e,t){let n=e.context(t),s;if((n&K.EMPTY_BEGIN_TEXT)!==0)s=K.EMPTY_BEGIN_TEXT|K.EMPTY_BEGIN_LINE;else if((n&K.EMPTY_BEGIN_LINE)!==0)s=K.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&K.isWordRune(a>>3);s=(n&K.EMPTY_WORD_BOUNDARY)!==0!==o?ft.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,qd),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,qd),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<ft.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===j.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),p=d>>3,E=d&7;if(E===0)break;let g=p<=se.MAX_LATIN1?o[p]:this.runeClass(p),N=c&&s.next!==null?s.next[g]:null;if(N===null&&(N=this.stepOrReset(s,g,p,n,h,l),N===null))return null;if(s=N,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=E}return s=this.stepOrReset(s,this.numClasses,xo,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==j.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==j.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Iv=32,Tv=500,Kd=256,bv=262144,Av=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Kd),this.jobArg=new Uint8Array(Kd),this.jobPos=new Int32Array(Kd),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Iv-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==M.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case M.FAIL:break;case M.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case M.ALT_MATCH:{let d=r.prog.getInst(h.out);if(M.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case M.RUNE:{let d=e.step(c);if(d===xt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case M.RUNE1:{let d=e.step(c);if(d===xt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case M.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===xt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case M.RUNE_ANY:{let d=e.step(c);if(d===xt.EOF())break;c+=d&7,a=h.out;continue}case M.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case M.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case M.NOP:a=h.out;continue;case M.MATCH:{if(s===j.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case M.LB_WRITE:case M.LB_CHECK:throw new ul("Backtracker cannot evaluate Lookbehind instructions");default:throw new ul("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},sl=[],il=class Ny{static shouldBacktrack(e){return e.numInst()<=Tv}static maxBitStateLen(e){return Ny.shouldBacktrack(e)?Math.floor(bv/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===K.EMPTY_ALL||(s===j.ANCHOR_START||s===j.ANCHOR_BOTH)&&n!==0||(a&K.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=sl.length>0?sl.pop():new Av,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&K.EMPTY_BEGIN_TEXT)!==0||s!==j.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let E=t.index(e,n);if(E<0)break;n+=E}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let p=t.step(n);d=p===xt.EOF()?0:p&7}}if(!l)return sl.push(o),null;let h=i===0?[]:K.toArray(o.matchcap.subarray(0,i));return sl.push(o),h}},X_=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},vv=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,p=E=>{let g=E?r:e,N=E?a:o,L=E?t:n;return d>0&&g[N]<=c[d]?!1:(c.push(g[N],g[N+1]),E?a+=2:o+=2,d+=2,l.push(L),!0)};for(;a<s||o<i;)if(o>=i?h=p(!0):a>=s||e[o]<r[a]?h=p(!1):h=p(!0),!h)return null;return{merged:c,next:l}},Sv=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new M(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},Rv=r=>{let e=new Sv(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==M.ALT&&n.op!==M.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==M.ALT&&a.op!==M.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==M.ALT&&a.op!==M.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===M.ALT||o.op===M.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Pv=r=>{let e=new X_(r.inst.length),t=new X_(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=Qd.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case M.ALT:case M.ALT_MATCH:{let d=s[h.out],p=s[h.arg];if(d&&p)return!1;if(p){let L=h.out;h.out=h.arg,h.arg=L;let z=d;d=p,p=z}d&&(s[l]=!0,h.op=M.ALT_MATCH);let E=n[h.out]||[],g=n[h.arg]||[];if(!a(E.length+g.length))return!1;let N=vv(E,g,h.out,h.arg);if(!N)return!1;n[l]=new Int32Array(N.merged),h.next=new Uint32Array(N.next);break}case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case M.MATCH:case M.FAIL:s[l]=h.op===M.MATCH;break;case M.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&j.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=se.simpleFold(p);E!==p;E=se.simpleFold(E))d.push(E,E);if(d.sort((E,g)=>E-g),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let p=0;p<h.runes.length;p++)d.push(h.runes[p])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&j.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=se.simpleFold(p);E!==p;E=se.simpleFold(E))d.push(E,E);d.sort((E,g)=>E-g)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,se.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case M.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,se.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let p=h.length-1,E=h[p],g=r.inst[E];if(d[p]===0){if(t.contains(E)){h.pop(),d.pop();continue}t.insert(E)}let N=0;switch(g.op){case M.ALT:case M.ALT_MATCH:N=2;break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:N=1}if(d[p]<N){h.push(d[p]===0?g.out:g.arg),d[p]++,d.push(0);continue}if(h.pop(),d.pop(),!o(E))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},Nv=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:case M.RUNE:break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:case M.MATCH:case M.FAIL:r.inst[t].next=null;break;case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Qd=class Yd{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=Yd.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==M.EMPTY_WIDTH||(t.arg&K.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===M.ALT||e.inst[i].op===M.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case M.ALT:case M.ALT_MATCH:if(o===M.MATCH||e.inst[a.arg].op===M.MATCH)return null;break;case M.EMPTY_WIDTH:if(o===M.MATCH){if((a.arg&K.EMPTY_END_TEXT)===K.EMPTY_END_TEXT)continue;return null}break;default:if(o===M.MATCH&&n)return null}}let s=Rv(e);return s=Pv(s),s!==null&&Nv(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===M.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,p=xt.EOF(),E=-1,g=0;l!==xt.EOF()&&(p=t.step(n+d),p!==xt.EOF()&&(E=p>>3,g=p&7));let N=t.context(n),L=a.start,z;for(;;){switch(z=a.inst[L],L=z.out,z.op){case M.MATCH:return s===j.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:K.toArray(o));case M.RUNE:if(!z.matchRune(h))return null;break;case M.RUNE1:if(h!==z.runes[0])return null;break;case M.RUNE_ANY:break;case M.RUNE_ANY_NOT_NL:if(h===10)return null;break;case M.ALT:case M.ALT_MATCH:L=Yd.next(z,h);continue;case M.FAIL:return null;case M.NOP:continue;case M.EMPTY_WIDTH:if((z.arg&~N)!==0)return null;continue;case M.CAPTURE:z.arg<o.length&&(o[z.arg]=n);continue;default:throw new ul("bad inst")}if(d===0)break;n+=d,N=E===-1?t.context(n):K.emptyOpContext(h,E),h=E,d=g,h!==-1&&(p=t.step(n+d),p!==xt.EOF()?(E=p>>3,g=p&7):(E=-1,g=0))}return c?i===0?[]:K.toArray(o):null}},S=class ce{static Op=vy(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ce.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===q.CODES["-"]?"\\":""}static fromRegexp(e){let t=new ce(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ce.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ce.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ce.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ce.Op.EMPTY_MATCH:e+="(?:)";break;case ce.Op.STAR:case ce.Op.PLUS:case ce.Op.QUEST:case ce.Op.REPEAT:{let t=this.subs[0];switch(t.op>ce.Op.CAPTURE||t.op===ce.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ce.Op.STAR:e+="*";break;case ce.Op.PLUS:e+="+";break;case ce.Op.QUEST:e+="?";break;case ce.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&j.NON_GREEDY)!==0&&(e+="?");break}case ce.Op.CONCAT:for(let t of this.subs)t.op===ce.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ce.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case ce.Op.LITERAL:(this.flags&j.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=K.escapeRune(t);(this.flags&j.FOLD_CASE)!==0&&(e+=")");break;case ce.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ce.Op.ANY_CHAR:e+="(?s:.)";break;case ce.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ce.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ce.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ce.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ce.Op.BEGIN_TEXT:e+="\\A";break;case ce.Op.END_TEXT:(this.flags&j.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ce.Op.BEGIN_LINE:e+="^";break;case ce.Op.END_LINE:e+="$";break;case ce.Op.WORD_BOUNDARY:e+="\\b";break;case ce.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ce.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===se.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=ce.quoteIfHyphen(n),e+=K.escapeRune(n),n!==s&&(e+="-",e+=ce.quoteIfHyphen(s),e+=K.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=ce.quoteIfHyphen(n),e+=K.escapeRune(n),n!==s&&(e+="-",e+=ce.quoteIfHyphen(s),e+=K.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===ce.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!ce.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<ce.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case ce.Op.ALTERNATE:case ce.Op.CONCAT:return e.subs.length;case ce.Op.STAR:case ce.Op.PLUS:case ce.Op.QUEST:case ce.Op.REPEAT:case ce.Op.CAPTURE:case ce.Op.PLB:case ce.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof ce)||e.op!==t.op)return!1;switch(e.op){case ce.Op.END_TEXT:if((e.flags&j.WAS_DOLLAR)!==(t.flags&j.WAS_DOLLAR))return!1;break;case ce.Op.LITERAL:case ce.Op.CHAR_CLASS:if((e.flags&j.FOLD_CASE)!==(t.flags&j.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case ce.Op.ALTERNATE:case ce.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case ce.Op.STAR:case ce.Op.PLUS:case ce.Op.QUEST:if((e.flags&j.NON_GREEDY)!==(t.flags&j.NON_GREEDY))return!1;break;case ce.Op.REPEAT:if((e.flags&j.NON_GREEDY)!==(t.flags&j.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case ce.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case ce.Op.PLB:case ce.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},ef=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},Z_=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let N=0;for(let L=0;L<g.length;L++){let z=N*e+g[L],ee=t.get(z);ee===void 0&&(ee=n.length,t.set(z,ee),n.push(N),s.push(g[L]),i.push(i[N]+1),a.push(0)),N=ee}a[N]=1}let o=n.length,c=new Int32Array(o-1);for(let g=1;g<o;g++)c[g-1]=g;c.sort((g,N)=>n[g]-n[N]||s[g]-s[N]);let l=new Int32Array(o+1);for(let g=1;g<o;g++)l[n[g]+1]++;for(let g=0;g<o;g++)l[g+1]+=l[g];let h=new Int32Array(o-1);for(let g=0;g<c.length;g++)h[g]=s[c[g]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let g=0;g<o;g++)d[g]=g;d.sort((g,N)=>i[g]-i[N]);let p=new Int32Array(o),E=Uint8Array.from(a);for(let g=1;g<o;g++){let N=d[g],L=n[N];if(L!==0){let z=p[L],ee=this.next(z,s[N]);for(;ee<0&&z!==0;)z=p[z],ee=this.next(z,s[N]);p[N]=ee>=0?ee:0}E[N]|=E[p[N]]}this.fail=p,this.match=E,this.maxLength=i.reduce((g,N)=>Math.max(g,N),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},Ov=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},we=class Gi{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Gi.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new Z_(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new Z_(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Gi.Type.NONE:return!0;case Gi.Type.EXACT:return this.occursFrom(e,t,n);case Gi.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Gi.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},kv=class Ui{static build(e){if(!e)return new we(we.Type.NONE);let t=ef.walk(e,Ui.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===we.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>Ui.leaf(e),enter:e=>Ui.enter(e),child:(e,t,n)=>Ui.child(e,t,n),leave:(e,t)=>Ui.leave(e,t)};static leaf(e){if(e.op!==S.Op.LITERAL)return new we(we.Type.NONE);if(e.runes.length===0||(e.flags&j.FOLD_CASE)!==0)return new we(we.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(se.isUnsearchable(e.runes[s]))return new we(we.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new we(we.Type.EXACT);return n.str=t,n.bytes=K.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case S.Op.CAPTURE:case S.Op.PLUS:return{result:void 0,subs:null,sub:null};case S.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new we(we.Type.NONE)};case S.Op.CONCAT:return{result:void 0,pf:new we(we.Type.AND),subs:[]};case S.Op.ALTERNATE:return{result:void 0,pf:new we(we.Type.OR),subs:[]};default:return{result:new we(we.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===we.Type.AND){if(n.type===we.Type.NONE)return;if(n.type===we.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===we.Type.NONE){t.result=new we(we.Type.NONE);return}if(n.type===we.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===we.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===we.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>we.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new we(we.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new we(we.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==we.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>we.MAX_AC_UNITS?new we(we.Type.NONE):(n.allExact=!0,n.cost=1,n):o>we.MAX_SCANS?new we(we.Type.NONE):(n.cost=o,n)}},sn=class{constructor(r=0,e=0){this.head=r,this.tail=e}},xv=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new M(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:e.push(n.out,n.arg);break;case M.MATCH:case M.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===M.NOP||e.op===M.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!M.isRuneOp(e.op)||e.runes.length!==1)return[e.op===M.MATCH,r];for(;M.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&j.FOLD_CASE)===0&&!se.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===M.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case M.EMPTY_WIDTH:r|=t.arg;break;case M.FAIL:return-1;case M.CAPTURE:case M.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new sn(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Ae=class{constructor(r,e){this.sign=r,this.cls=e}},ey=[48,57],ty=[9,10,12,13,32,32],ny=[48,57,65,90,95,95,97,122],ry=new Map([["\\d",new Ae(1,ey)],["\\D",new Ae(-1,ey)],["\\s",new Ae(1,ty)],["\\S",new Ae(-1,ty)],["\\w",new Ae(1,ny)],["\\W",new Ae(-1,ny)]]),sy=[48,57,65,90,97,122],iy=[65,90,97,122],ay=[0,127],oy=[9,9,32,32],uy=[0,31,127,127],cy=[48,57],ly=[33,126],hy=[97,122],By=[32,126],dy=[33,47,58,64,91,96,123,126],fy=[9,13,32,32],py=[65,90],gy=[48,57,65,90,95,95,97,122],my=[48,57,65,70,97,102],Cy=new Map([["[:alnum:]",new Ae(1,sy)],["[:^alnum:]",new Ae(-1,sy)],["[:alpha:]",new Ae(1,iy)],["[:^alpha:]",new Ae(-1,iy)],["[:ascii:]",new Ae(1,ay)],["[:^ascii:]",new Ae(-1,ay)],["[:blank:]",new Ae(1,oy)],["[:^blank:]",new Ae(-1,oy)],["[:cntrl:]",new Ae(1,uy)],["[:^cntrl:]",new Ae(-1,uy)],["[:digit:]",new Ae(1,cy)],["[:^digit:]",new Ae(-1,cy)],["[:graph:]",new Ae(1,ly)],["[:^graph:]",new Ae(-1,ly)],["[:lower:]",new Ae(1,hy)],["[:^lower:]",new Ae(-1,hy)],["[:print:]",new Ae(1,By)],["[:^print:]",new Ae(-1,By)],["[:punct:]",new Ae(1,dy)],["[:^punct:]",new Ae(-1,dy)],["[:space:]",new Ae(1,fy)],["[:^space:]",new Ae(-1,fy)],["[:upper:]",new Ae(1,py)],["[:^upper:]",new Ae(-1,py)],["[:word:]",new Ae(1,gy)],["[:^word:]",new Ae(-1,gy)],["[:xdigit:]",new Ae(1,my)],["[:^xdigit:]",new Ae(-1,my)]]),Ey=new WeakMap,Ar=class bs{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=K.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Ey.get(e)??Math.max(bs.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Ey.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||bs.isClean(this.r,this.len))return this;bs.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&j.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(bs.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=se.MIN_FOLD&&t>=se.MAX_FOLD)return this.appendRange(e,t);if(t<se.MIN_FOLD||e>se.MAX_FOLD)return this.appendRange(e,t);e<se.MIN_FOLD&&(this.appendRange(e,se.MIN_FOLD-1),e=se.MIN_FOLD),t>se.MAX_FOLD&&(this.appendRange(se.MAX_FOLD+1,t),t=se.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=se.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=se.MAX_RUNE&&this.appendRange(t,se.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=se.MAX_RUNE&&this.appendRange(t,se.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=se.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=se.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new bs().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return bs.charClassToString(this.r,this.len)}},Fv=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=K.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},cl=class oe{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new C(new Uint32Array([0,se.MAX_RUNE,1]));static ASCII_TABLE=new C(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:oe.ANY_TABLE,fold:oe.ANY_TABLE,sign:1}:e==="Ascii"?{tab:oe.ASCII_TABLE,fold:oe.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:kt.CATEGORIES.get("Cn"),fold:kt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:kt.CATEGORIES.get("LC"),fold:kt.FOLD_CATEGORIES.get("LC"),sign:1}:kt.CATEGORIES.has(e)?{tab:kt.CATEGORIES.get(e),fold:kt.FOLD_CATEGORIES.get(e),sign:1}:kt.SCRIPTS.has(e)?{tab:kt.SCRIPTS.get(e),fold:kt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<se.MIN_FOLD||e>se.MAX_FOLD)return e;let t=e,n=e;for(e=se.simpleFold(e);e!==n;e=se.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===S.Op.EMPTY_MATCH)return null;if(e.op===S.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===S.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new S(S.Op.LITERAL);return n.flags=t,n.runes=K.stringToRunes(e),n}static parse(e,t){return new oe(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=oe.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=oe.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Re(oe.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&se.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==q.CODES._&&!K.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=q.CODES[0]&&e.peek()<=q.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===q.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===S.Op.LITERAL&&e.runes.length===1||e.op===S.Op.CHAR_CLASS||e.op===S.Op.ANY_CHAR_NOT_NL||e.op===S.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case S.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case S.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case S.Op.ANY_CHAR_NOT_NL:return t!==q.CODES[`
`];case S.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case S.Op.ANY_CHAR:break;case S.Op.ANY_CHAR_NOT_NL:oe.matchRune(t,q.CODES[`
`])&&(e.op=S.Op.ANY_CHAR);break;case S.Op.CHAR_CLASS:{let n=new Ar(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===S.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case S.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=S.Op.CHAR_CLASS,e.runes=new Ar().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Re(oe.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case q.CODES[1]:case q.CODES[2]:case q.CODES[3]:case q.CODES[4]:case q.CODES[5]:case q.CODES[6]:case q.CODES[7]:if(!e.more()||e.peek()<q.CODES[0]||e.peek()>q.CODES[7])break;case q.CODES[0]:{let s=n-q.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<q.CODES[0]||e.peek()>q.CODES[7]);i++)s=s*8+e.peek()-q.CODES[0],e.skip(1);return s}case q.CODES.x:{if(!e.more())break;if(n=e.pop(),n===q.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===q.CODES["}"])break;let c=K.unhex(n);if(c<0||(o=o*16+c,o>se.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=K.unhex(n);if(!e.more())break;n=e.pop();let i=K.unhex(n);if(s<0||i<0)break;return s*16+i}case q.CODES.a:return q.CODES["\x07"];case q.CODES.f:return q.CODES["\f"];case q.CODES.n:return q.CODES[`
`];case q.CODES.r:return q.CODES["\r"];case q.CODES.t:return q.CODES["	"];case q.CODES.v:return q.CODES["\v"];default:if(n<=se.MAX_ASCII&&!K.isalnum(n))return n}throw new Re(oe.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Re(oe.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?oe.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===S.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new S(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>oe.MAX_RUNES)throw new Re(oe.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>oe.MAX_SIZE)throw new Re(oe.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===S.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(oe.MAX_SIZE/this.repeats)?this.repeats=oe.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(oe.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,oe.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case S.Op.LITERAL:n=e.runes.length;break;case S.Op.PLB:case S.Op.NLB:n=4+t.get(e.subs[0]);break;case S.Op.CAPTURE:case S.Op.STAR:n=2+t.get(e.subs[0]);break;case S.Op.PLUS:case S.Op.QUEST:n=1+t.get(e.subs[0]);break;case S.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case S.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case S.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>oe.MAX_HEIGHT)throw new Re(oe.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<oe.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!S.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===S.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~j.FOLD_CASE))return null;e.op=S.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~j.FOLD_CASE}else if(e.op===S.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&se.simpleFold(e.runes[0])===e.runes[2]&&se.simpleFold(e.runes[2])===e.runes[0]||e.op===S.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&se.simpleFold(e.runes[0])===e.runes[1]&&se.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|j.FOLD_CASE))return null;e.op=S.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|j.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==S.Op.LITERAL||i.op!==S.Op.LITERAL||(s.flags&j.FOLD_CASE)!==(i.flags&j.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(S.Op.LITERAL);return n.flags=t,(t&j.FOLD_CASE)!==0&&(e=oe.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=oe.MAX_GROUP_DEPTH)throw new Re(oe.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(S.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&j.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=j.NON_GREEDY),a!==-1))throw new Re(oe.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new Re(oe.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(S.isPseudoOp(l.op))throw new Re(oe.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===S.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new Re(oe.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===S.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(S.Op.EMPTY_MATCH)):this.repush(this.collapse(e,S.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(S.Op.NO_MATCH)):this.repush(this.collapse(e,S.Op.ALTERNATE))}cleanAlt(e){e.op===S.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Ar.isClean(e.runes,e.runes.length))&&(e.runes=new Ar(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===se.MAX_RUNE?(e.runes=new Int32Array(0),e.op=S.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===q.CODES[`
`]-1&&e.runes[2]===q.CODES[`
`]+1&&e.runes[3]===se.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=S.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===S.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===S.Op.CONCAT&&this.size!==null,s=t===S.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let p=0;p<d.subs.length;p++)c[l++]=d.subs[p];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=oe.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=oe.MAX_HEIGHT)throw new Re(oe.ERR_NESTING_DEPTH);let l=this.hoist(s,S.Op.ALTERNATE);n=oe.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=oe.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(S.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===S.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===S.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&j.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(S.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=oe.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(oe.isCharClass(e.first)||e.first.op===S.Op.REPEAT&&e.first.min===e.first.max&&oe.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&oe.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)oe.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===S.Op.EMPTY_MATCH&&e[s+1].op===S.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===S.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===S.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=S.Op.EMPTY_MATCH,e.subs=S.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===S.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=S.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===S.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=S.Op.EMPTY_MATCH,e.subs=S.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(S.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&j.LITERAL)!==0)return oe.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new Fv(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case q.CODES["("]:if((this.flags&j.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&j.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case q.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case q.CODES[")"]:this.parseRightParen(),s.skip(1);break;case q.CODES["^"]:(this.flags&j.ONE_LINE)!==0?this.op(S.Op.BEGIN_TEXT):this.op(S.Op.BEGIN_LINE),s.skip(1);break;case q.CODES.$:(this.flags&j.ONE_LINE)!==0?this.op(S.Op.END_TEXT).flags|=j.WAS_DOLLAR:this.op(S.Op.END_LINE),s.skip(1);break;case q.CODES["."]:(this.flags&j.DOT_NL)!==0?this.op(S.Op.ANY_CHAR):this.op(S.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case q.CODES["["]:this.parseClass(s);break;case q.CODES["*"]:case q.CODES["+"]:case q.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case q.CODES["*"]:a=S.Op.STAR;break;case q.CODES["+"]:a=S.Op.PLUS;break;case q.CODES["?"]:a=S.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case q.CODES["{"]:{let a=s.pos(),o=oe.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&se.MAX_BMP)<<16>>16,this.repeat(S.Op.REPEAT,t,n,i,s,e);break}case q.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&j.PERL_X)!==0&&s.more())switch(s.pop()){case q.CODES.A:this.op(S.Op.BEGIN_TEXT);break e;case q.CODES.b:this.op(S.Op.WORD_BOUNDARY);break e;case q.CODES.B:this.op(S.Op.NO_WORD_BOUNDARY);break e;case q.CODES.C:throw new Re(oe.ERR_INVALID_ESCAPE,"\\C");case q.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let p=l.codePointAt(d);this.literal(p),d+=K.charCount(p)}break e}case q.CODES.z:this.op(S.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(S.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Ar;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new Ar;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(oe.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Re(oe.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Re(oe.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!oe.isValidCaptureName(l))throw new Re(oe.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new Re(oe.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case q.CODES.i:s|=j.FOLD_CASE,a=!0;break;case q.CODES.m:s&=~j.ONE_LINE,a=!0;break;case q.CODES.s:s|=j.DOT_NL,a=!0;break;case q.CODES.U:s|=j.NON_GREEDY,a=!0;break;case q.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case q.CODES[":"]:case q.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===q.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Re(oe.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(S.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===S.Op.VERTICAL_BAR&&oe.isCharClass(this.stack[e-1])&&oe.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return oe.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===S.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Re(oe.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==S.Op.LEFT_PAREN)throw new Re(oe.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(oe.hasCapture(e))throw new Re(oe.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=S.Op.PLB:t.op=S.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=S.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&j.PERL_X)===0||!e.more()||e.pop()!==q.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=ry.has(s)?ry.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&j.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Cy.has(i)?Cy.get(i):null;if(a===null)throw new Re(oe.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&j.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&j.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===q.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==q.CODES["{"])a=K.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===q.CODES["^"]&&(s=0-s,a=a.substring(1));let o=oe.unicodeTable(a);if(o===null)throw new Re(oe.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&j.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new Ar().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(S.Op.CHAR_CLASS);n.flags=this.flags;let s=new Ar,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&j.CLASS_NL)===0&&s.appendRange(q.CODES[`
`],q.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==q.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&j.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=oe.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=oe.parseClassChar(e,t),l<c)throw new Re(oe.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&j.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Lv=new Int32Array([0,q.CODES[`
`]-1,q.CODES[`
`]+1,se.MAX_RUNE]),_y=new Int32Array([0,se.MAX_RUNE]),al=class{constructor(r=0,e=new sn,t=!1){this.i=r,this.out=e,this.nullable=t}},Oy=class Lo{static FIXED_INSTS=2;static compileRegexp(e){let t=new Lo,n=t.compile(e);return t.prog.patch(n.out,t.newInst(M.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Lo;if(e.length===0)return t.prog.start=t.newInst(M.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(M.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(M.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new xv,this.maxInst=cl.MAX_SIZE+Lo.FIXED_INSTS,this.newInst(M.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Fo(`${cl.ERR_LARGE}: the program needs more than ${this.maxInst-Lo.FIXED_INSTS} instructions`);return this.prog.addInst(e),new al(this.prog.numInst()-1,new sn,!0)}nop(){let e=this.newInst(M.NOP);return e.out=new sn(e.i<<1,e.i<<1),e}fail(){return new al}cap(e){let t=this.newInst(M.CAPTURE);return t.out=new sn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new al(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new sn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new sn(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new sn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new sn(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new al(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(M.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new sn(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(M.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=j.FOLD_CASE,(e.length!==1||se.simpleFold(e[0])===e[0])&&(t&=~j.FOLD_CASE),s.arg=t,n.out=new sn(n.i<<1,n.i<<1),(t&j.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=M.RUNE1:e.length===2&&e[0]===0&&e[1]===se.MAX_RUNE?s.op=M.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===q.CODES[`
`]-1&&e[2]===q.CODES[`
`]+1&&e[3]===se.MAX_RUNE&&(s.op=M.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(M.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(_y,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(M.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new sn(c.i<<1,c.i<<1),c}compile(e){return ef.walk(e,this.walker)}leaf(e){switch(e.op){case S.Op.NO_MATCH:return this.fail();case S.Op.EMPTY_MATCH:return this.nop();case S.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case S.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case S.Op.ANY_CHAR_NOT_NL:return this.rune(Lv,0);case S.Op.ANY_CHAR:return this.rune(_y,0);case S.Op.BEGIN_LINE:return this.empty(K.EMPTY_BEGIN_LINE);case S.Op.END_LINE:return this.empty(K.EMPTY_END_LINE);case S.Op.BEGIN_TEXT:return this.empty(K.EMPTY_BEGIN_TEXT);case S.Op.END_TEXT:return this.empty(K.EMPTY_END_TEXT);case S.Op.WORD_BOUNDARY:return this.empty(K.EMPTY_WORD_BOUNDARY);case S.Op.NO_WORD_BOUNDARY:return this.empty(K.EMPTY_NO_WORD_BOUNDARY);case S.Op.CONCAT:case S.Op.ALTERNATE:return this.nop();default:throw new Fo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return{result:void 0,sub:null};case S.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case S.Op.CONCAT:case S.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Fo("regexp: unhandled case in compile")}}child(e,t,n){e.op===S.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===S.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case S.Op.PLB:case S.Op.NLB:return this.lookBehind(t.sub,e.lb);case S.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case S.Op.STAR:return this.star(t.sub,(e.flags&j.NON_GREEDY)!==0);case S.Op.PLUS:return this.plus(t.sub,(e.flags&j.NON_GREEDY)!==0);case S.Op.QUEST:return this.quest(t.sub,(e.flags&j.NON_GREEDY)!==0);case S.Op.CONCAT:case S.Op.ALTERNATE:return t.f;default:throw new Fo("regexp: unhandled case in compile")}}},ky=class At{static simplify(e){return e===null?null:ef.walk(e,At.WALKER)}static WALKER={leaf:e=>At.leaf(e),enter:e=>At.enter(e),child:(e,t,n,s)=>At.child(e,t,n,s),leave:(e,t)=>At.leave(e,t)};static leaf(e){if(e.op===S.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new S(S.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===se.MAX_RUNE)return new S(S.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===q.CODES[`
`]-1&&e.runes[2]===q.CODES[`
`]+1&&e.runes[3]===se.MAX_RUNE)return new S(S.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.CAPTURE:case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return{result:void 0,subs:null,sub:null};case S.Op.CONCAT:case S.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case S.Op.REPEAT:return e.min===0&&e.max===0?{result:new S(S.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===S.Op.CONCAT){if(n.op===S.Op.NO_MATCH){t.result=new S(S.Op.NO_MATCH);return}if(n.op===S.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===S.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===S.Op.NO_MATCH){t.changed=!0;return}if(n.op===S.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=S.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case S.Op.CONCAT:case S.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new S(e.op===S.Op.CONCAT?S.Op.EMPTY_MATCH:S.Op.NO_MATCH);if(n.length===1)return n[0];let s=S.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return At.simplify1(e.op,e.flags,t.sub,e);case S.Op.REPEAT:return At.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return At.simplify1(S.Op.STAR,e.flags,t,null);if(e.min===1)return At.simplify1(S.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(At.simplify1(S.Op.PLUS,e.flags,t,null)),At.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=At.simplify1(S.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=At.simplify1(S.Op.QUEST,e.flags,At.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?At.concat(n):new S(S.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===S.Op.NO_MATCH)return new S(S.Op.NO_MATCH);if(i.op!==S.Op.EMPTY_MATCH){if(i.op===S.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new S(S.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new S(S.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===S.Op.EMPTY_MATCH)return n;if(n.op===S.Op.NO_MATCH)return e===S.Op.PLUS?n:new S(S.Op.EMPTY_MATCH);if(e===n.op&&(t&j.NON_GREEDY)===(n.flags&j.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&j.NON_GREEDY)===(t&j.NON_GREEDY)&&n===s.subs[0])return s;let i=new S(e);return i.flags=t,i.subs=[n],i}},Vv=class As{static initTest(e){let t=As.compile(e),n=new As(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return As.compileImpl(e,j.PERL,!1)}static compilePOSIX(e){return As.compileImpl(e,j.POSIX,!0)}static compileImpl(e,t,n){let s=cl.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=kv.build(s);s=ky.simplify(s);let c=Oy.compileRegexp(s),l=new As(e,c,i,n);l.prefilter=o.type===we.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=K.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return As.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Qd.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Zd(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===j.ANCHOR_START||n===j.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===j.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===j.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===j.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===j.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new wv(this.prog):null}createPrefilterState(){return this.prefilter!==null?new Ov(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===j.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return Qd.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=il.maxBitStateLen(this.prog)?il.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=il.maxBitStateLen(this.prog))return il.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Py.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(Ne.fromUTF16(e),0,j.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof Rs||(K.isByteArray(e)?e=Ss.utf8(e):e=Ss.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?Ne.fromUTF16(e.asCharSequence(),0,n,s):Ne.fromUTF8(e.asBytes(),0,n,s),l=i===j.ANCHOR_BOTH?i:j.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?Ne.fromUTF16(e.asCharSequence(),0,n):Ne.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(Ne.fromUTF8(e),0,j.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=Ne.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,j.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let p=o.step(i)&7;if(i+p>d[1]?i+=p:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,j.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let p=!0;if(d[1]===a){d[0]===c&&(p=!1);let E=e.step(a);E<0?a=i+1:a+=E&7}else a=d[1];c=d[1],p&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(Ne.fromUTF8(e),0,j.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Ne.fromUTF8(e),0,j.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Ne.fromUTF16(e),0,j.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ne.fromUTF16(e),0,j.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Ne.fromUTF8(e),0,j.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ne.fromUTF8(e),0,j.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Ne.fromUTF16(e),0,j.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ne.fromUTF16(e),0,j.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Ne.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Ne.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Ne.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Ne.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Ne.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Ne.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Ne.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Ne.fromUTF16(e),t);return n.length===0?null:n}},fO=class vs{static UNANCHORED=j.UNANCHORED;static ANCHOR_START=j.ANCHOR_START;static ANCHOR_BOTH=j.ANCHOR_BOTH;constructor(e=vs.UNANCHORED,t=0,n=8388608){if(![vs.UNANCHORED,vs.ANCHOR_START,vs.ANCHOR_BOTH].includes(e))throw new by("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(K.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:K.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=j.PERL;(t&_t.DISABLE_UNICODE_GROUPS)!==0&&(s&=~j.UNICODE_GROUPS),(t&_t.LOOKBEHINDS)!==0&&(s|=j.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Fo("Cannot add patterns after compile");K.checkPattern(e),e=K.toText(e);let t=e;(this.jsFlags&_t.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&_t.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&_t.MULTILINE)!==0&&(t=`(?m)${t}`);let n=cl.parse(t,this.re2Flags);return this.regexps.push(ky.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Oy.compileSet(this.regexps),this.dfa=new Zd(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=K.isByteArray(e)?Ne.fromUTF8(e):Ne.fromUTF16(e),n=j.UNANCHORED;this.anchor===vs.ANCHOR_START?n=j.ANCHOR_START:this.anchor===vs.ANCHOR_BOTH&&(n=j.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Py.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},xy=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Mv=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=se.MAX_RUNE&&e.push([t,se.MAX_RUNE]),e},ol=r=>`\\x{${r.toString(16).toUpperCase()}}`,Fy=r=>r.map(([e,t])=>e===t?ol(e):`${ol(e)}-${ol(t)}`).join(""),yy=Fy(xy),Gv=Fy(Mv(xy)),Uv="[^\\n\\r\\x{2028}\\x{2029}]",Hv="unsupported named backreference",wy="unsupported class set syntax of the v flag",jv=class Xn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Xn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!K.isString(e))return e;e=K.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],p=!1,E=null,g=0;for(;g<c;){let L=e[g];if(L==="\\"){if(g+1<c)switch(L=e[g+1],L){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<c){let Q=e[g+2].charCodeAt(0);if(Q>=65&&Q<=90||Q>=97&&Q<=122){let Be=Q%32;a+="\\x",a+=(Be>>4).toString(16).toUpperCase(),a+=(Be&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<c)if(e[g+2]==="{"){let Q=g+3,Be=!1,Ee=!1;for(;Q<c;){let de=e[Q];if(de==="}"){Ee=!0;break}if(!Xn.isHexadecimal(de))break;Be=!0,Q++}if(Ee&&Be){a+="\\x",g+=2,o=!0;continue}}else{let Q=Xn.unicodeEscapeAt(e,g);if(Q>=0){let Be=Q>=55296&&Q<=56319?Xn.unicodeEscapeAt(e,g+6):-1;Be>=56320&&Be<=57343?(a+=ol((Q-55296<<10)+(Be-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let Q=!1;if(g+2<c&&e[g+2]==="{"){let Be=g+3,Ee=!1,de=!1;for(;Be<c;){let b=e[Be];if(b==="}"){de=!0;break}if(!Xn.isHexadecimal(b))break;Ee=!0,Be++}de&&Ee&&(Q=!0)}else g+3<c&&Xn.isHexadecimal(e[g+2])&&Xn.isHexadecimal(e[g+3])&&(Q=!0);Q?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{l?(a+=L==="s"?yy:Gv,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(L==="s"?"[":"[^")+yy+"]",g+=2),o=!0;continue}case"k":if(!l&&E===null){let Q=e[g+2]==="<"?e.indexOf(">",g+3):-1;E=Q<0?"\\k":e.substring(g,Q+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+L,g+=2;continue;default:{if(L==="q"&&l&&i)throw new Re(wy,e.substring(h));let Q=e.codePointAt(g+1);if(Q>=48&&Q<=57||Q>=65&&Q<=90||Q>=97&&Q<=122){let Be=K.charCount(Q);a+=e.substring(g+1,g+1+Be),g+=Be+1,o=!0}else{a+="\\";let Be=K.charCount(Q);a+=e.substring(g+1,g+1+Be),g+=Be+1}continue}}}else if(L==="/"){a+="\\/",g+=1,o=!0;continue}else if(L==="."&&!l&&n&&!s){a+=Uv,g+=1,o=!0;continue}else{if(l&&i&&(L==="["||(L==="-"||L==="&")&&e[g+1]===L))throw new Re(wy,e.substring(h));if(l&&L==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(L==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}l||(h=g),l=!0}else if(L==="]")l=!1;else if(!l&&L==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<c&&!"=!>)".includes(e[g+3])){p=!0,a+="(?P<",g+=3,o=!0;continue}s=Xn.dotAllInGroup(e,g+2,s)}}else!l&&L===")"&&d.length>0&&(s=d.pop())}let z=e.codePointAt(g),ee=K.charCount(z);a+=e.substring(g,g+ee),g+=ee}if(p&&E!==null)throw new Re(Hv,E);let N=o?a:e;return t.length>0?`(?${t})${N}`:N}},Dy=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},ll=class Rn{static CASE_INSENSITIVE=_t.CASE_INSENSITIVE;static DOTALL=_t.DOTALL;static MULTILINE=_t.MULTILINE;static DISABLE_UNICODE_GROUPS=_t.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=_t.LONGEST_MATCH;static LOOKBEHINDS=_t.LOOKBEHINDS;static quote(e){return K.quoteMeta(e)}static quoteReplacement(e,t=!1){return z_.quoteReplacement(e,t)}static translateRegExp(e){return jv.translate(e)}static compile(e,t=0){K.checkPattern(e),K.checkFlags(t),e=K.toText(e);let n=e;(t&Rn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Rn.DOTALL)!==0&&(n=`(?s)${n}`),(t&Rn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=j.PERL;(t&Rn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~j.UNICODE_GROUPS),(t&Rn.LOOKBEHINDS)!==0&&(s|=j.LOOKBEHIND);let i=new Rn(e,t);return i.re2Input=Vv.compileImpl(n,s,(t&Rn.LONGEST_MATCH)!==0),i}static matches(e,t){return Rn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Rn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return K.isByteArray(e)&&(e=Ss.utf8(e)),new z_(this,e)}test(e){return K.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=K.isByteArray(e)?Ne.fromUTF8(e):Ne.fromUTF16(e);return this.re2Input.executeEngine(t,0,j.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Dy(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:K.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Dy(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma="13.5.0";function $w(r){Ma=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ys=new Dr("@firebase/firestore");function Wi(){return Ys.logLevel}function $(r,...e){if(Ys.logLevel<=Ie.DEBUG){let t=e.map(Em);Ys.debug(`Firestore (${Ma}): ${r}`,...t)}}function Qe(r,...e){if(Ys.logLevel<=Ie.ERROR){let t=e.map(Em);Ys.error(`Firestore (${Ma}): ${r}`,...t)}}function cn(r,...e){if(Ys.logLevel<=Ie.WARN){let t=e.map(Em);Ys.warn(`Firestore (${Ma}): ${r}`,...t)}}function Em(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ie(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,Jw(r,n,t)}function Jw(r,e,t){let n=`FIRESTORE (${Ma}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Qe(n),new Error(n)}function Y(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||Jw(e,s,n)}function le(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qv(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ia=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=qv(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function Ce(r,e){return r<e?-1:r>e?1:0}function ru(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return tf(s)===tf(i)?Ce(s,i):tf(s)?1:-1}return Ce(r.length,e.length)}var Kv=55296,$v=57343;function tf(r){let e=r.charCodeAt(0);return e>=Kv&&e<=$v}function aa(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function zw(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ue=class r{constructor(e,t){this.comparator=e,this.root=t||Fn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Fn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Fn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ea(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ea(this.root,e,this.comparator,!1)}getReverseIterator(){return new ea(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ea(this.root,e,this.comparator,!0)}},ea=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Fn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};Fn.EMPTY=null,Fn.RED=!0,Fn.BLACK=!1;Fn.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Fn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oe=class r{constructor(e){this.comparator=e,this.data=new Ue(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new bl(this.data.getIterator())}getIteratorFrom(e){return new bl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},bl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function Hi(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},W=class extends Vt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oa="__name__",Al=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ie(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Ce(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):ru(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Qn.fromString(e.substring(4,e.length-2))}},be=class r extends Al{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new W(U.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},Jv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,tt=class Qi extends Al{construct(e,t,n){return new Qi(e,t,n)}static isValidIdentifier(e){return Jv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Qi.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===oa}static keyField(){return new Qi([oa])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new W(U.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new W(U.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new W(U.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new W(U.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Qi(t)}static emptyPath(){return new Qi([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yt=class r{constructor(e){this.fields=e,e.sort(tt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Oe(tt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return aa(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xs(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function rs(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function Ww(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function Qw(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var te=class r{constructor(e){this.path=e}static fromPath(e){return new r(be.fromString(e))}static fromName(e){return new r(be.fromString(e).popFirst(5))}static empty(){return new r(be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return be.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new be(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yw(r,e,t){if(!t)throw new W(U.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Xw(r,e,t,n){if(e===!0&&n===!0)throw new W(U.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Ly(r){if(!te.isDocumentKey(r))throw new W(U.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Vy(r){if(te.isDocumentKey(r))throw new W(U.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function xu(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Fu(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ie(12329,{type:typeof r})}function _i(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new W(U.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Fu(r);throw new W(U.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ye(r,e){let t={typeString:r};return e&&(t.value=e),t}function Lu(r,e){if(!xu(r))throw new W(U.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new W(U.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var My=-62135596800,Gy=1e6,Ve=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Gy);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new W(U.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new W(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new W(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<My)throw new W(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new W(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Gy}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new W(U.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Ce(this.nanoseconds,e.nanoseconds):Ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Lu(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-My;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ve._jsonSchemaVersion="firestore/timestamp/1.0",Ve._jsonSchema={type:Ye("string",Ve._jsonSchemaVersion),seconds:Ye("number"),nanoseconds:Ye("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vl=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xe=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new vl("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};xe.EMPTY_BYTE_STRING=new xe("");var zv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ar(r){if(Y(!!r,39018),typeof r=="string"){let e=0,t=zv.exec(r);if(Y(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ge(r.seconds),nanos:Ge(r.nanos)}}function Ge(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Cn(r){return typeof r=="string"?xe.fromBase64String(r):xe.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zw="server_timestamp",eD="__type__",tD="__previous_value__",nD="__local_write_time__";function Hh(r){return(r?.mapValue?.fields||{})[eD]?.stringValue===Zw}function Vu(r){let e=r.mapValue.fields[tD];return Hh(e)?Vu(e):e}function ua(r){let e=ar(r.mapValue.fields[nD].timestampValue);return new Ve(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bf=class{constructor(e,t,n,s,i,a,o,c,l,h,d,p,E){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=p,this.grpcFlowControlWindow=E}},Sl="(default)",Fr=class r{constructor(e,t){this.projectId=e,this.database=t||Sl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Sl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function rD(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new W(U.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fr(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var We=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pt,ta,df,Cl,El,Ko;We.C=59,We.p=646456993,We.m=-646457032,We.M=0xccccccccccccd00,We.oe=0x8000000000000000n,We.H=2147483648,We.te=0x00000000ffffffffn,We._e=0xffffffff00000000n,We.N=Math.log(10)/Math.log(2),We.B=1/Math.log(2),We.q=2147483647,We.S=0xffffffffn,We.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],We.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var ke=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-We.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ht(r,pt,"f",ta)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ht(r,pt,"f",ta)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ht(r,pt,"m",df).call(r,this.u)+ht(r,pt,"m",df).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=We.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,ht(r,pt,"m",Ko).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ht(r,pt,"m",Cl).call(r,e,n);)t[s++]=ht(r,pt,"m",El).call(r,e,n++);if(e[n]==="."){let c=++n;for(;ht(r,pt,"m",Cl).call(r,e,n);)t[s++]=ht(r,pt,"m",El).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;ht(r,pt,"m",Cl).call(r,e,n);)if(c=10*c+ht(r,pt,"m",El).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=We.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};pt=ke,df=function(e){return e.toString(16).padStart(16,"0")},Cl=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},El=function(e,t){return e.codePointAt(t)-48},Ko=function(e){return e+We.q},ta={value:Number(We.S)},ke.he=new ke(!1,0,0n,0n),ke.Te=new ke(!0,0,0n,0n),ke.NaN=new ke(!1,ht(ke,pt,"f",ta),1n<<63n,0n),ke.le=new ke(!0,ht(ke,pt,"f",ta),0n,0n),ke.Ee=new ke(!1,ht(ke,pt,"f",ta),0n,0n),new ke(!0,ht(ke,pt,"m",Ko).call(ke,63),0n,0n),new ke(!1,ht(ke,pt,"m",Ko).call(ke,0),0n,0n),new ke(!0,ht(ke,pt,"m",Ko).call(ke,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hs=-1;function jh(r){return r==null}function ca(r){return r===0&&1/r==-1/0}function sD(r){return typeof r=="number"&&Number.isInteger(r)&&!ca(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function iD(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qh="__type__",Kh="__vector__",Zs="value",Wv="server_timestamp",_m="__min__",Mu="__max__",Nn="__regex__",la="pattern",ha="options",ei="__oid__",ss="__int__",or="__decimal128__",tr="__request_timestamp__",su="seconds",iu="increment",Ba="__binary__",ur={nullValue:"NULL_VALUE"},Vs={mapValue:{fields:{__type__:{stringValue:Mu}}}},aD={mapValue:{fields:{[qh]:{stringValue:Kh},[Zs]:{arrayValue:{}}}}},ym={mapValue:{fields:{[_m]:{nullValue:"NULL_VALUE"}}}},wm={mapValue:{fields:{[Mu]:{nullValue:"NULL_VALUE"}}}},oD={mapValue:{fields:{[ei]:{stringValue:""}}}},uD={mapValue:{fields:{[tr]:{mapValue:{fields:{[su]:{integerValue:0},[iu]:{integerValue:0}}}}}}},cD={mapValue:{fields:{[Nn]:{mapValue:{fields:{[la]:{stringValue:""},[ha]:{stringValue:""}}}}}}},fe,an;(an=fe||(fe={})).Pe="regexValue",an.Ie="bsonObjectIdValue",an.Re="int32Value",an.Ae="decimal128Value",an.Ve="bsonTimestampValue",an.de="bsonBinaryValue",an.fe="minKeyValue",an.me="maxKeyValue",an.pe="maxValue",an.ge="vectorValue",an.ye="serverTimestampValue",an.we="regularMapValue";var Uy={[Kh]:fe.ge,[Mu]:fe.pe,[Wv]:fe.ye},lD={[Nn]:fe.Pe,[ei]:fe.Ie,[ss]:fe.Re,[or]:fe.Ae,[tr]:fe.Ve,[Ba]:fe.de,[_m]:fe.fe,[Mu]:fe.me},Qv=new Set(Object.values(lD)),Ht={booleanValue:!0},mt={booleanValue:!1};function nt(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ie(28295,{value:r});switch(Gu(r)){case fe.ye:return 6;case fe.pe:return 9007199254740991;case fe.ge:return 14;case fe.Pe:return 12;case fe.Ie:return 10;case fe.Re:case fe.Ae:return 3;case fe.Ve:return 5;case fe.de:return 8;case fe.fe:return 1;case fe.me:return 16;default:return 15}}function ln(r,e,t){if(r===e)return!0;let n=nt(r);if(n!==nt(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return ua(r).isEqual(ua(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=ar(i.timestampValue),c=ar(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return fD(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Ge(i.geoPointValue.latitude)===Ge(a.geoPointValue.latitude)&&Ge(i.geoPointValue.longitude)===Ge(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(hn(i)&&hn(a))return BD(i,a)===0;if("integerValue"in i&&"integerValue"in a||Lr(i)&&Lr(a))return ou(i)===ou(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Ge(i.doubleValue),l=Ge(a.doubleValue);else{if(!o?.be)return!1;c=Ge(i.integerValue??i.doubleValue),l=Ge(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||ca(c)===ca(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return aa(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>ln(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(Xs(c)!==Xs(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!ln(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return dD(r,e)===0;case 12:return pD(r,e)===0;case 10:return gD(r,e)===0;default:return ie(52216,{left:r})}}function au(r,e){return(r.values||[]).find(t=>ln(t,e))!==void 0}function Pt(r,e){if(r===e)return 0;let t=nt(r),n=nt(e);if(t!==n)return Ce(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Ce(r.booleanValue,e.booleanValue);case 3:return uu(r,e);case 4:return jy(r.timestampValue,e.timestampValue);case 6:return jy(ua(r),ua(e));case 7:return ru(r.stringValue,e.stringValue);case 8:return fD(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=Ce(o[l],c[l]);if(h!==0)return h}return Ce(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=Ce(Ge(i.latitude),Ge(a.latitude));return o!==0?o:Ce(Ge(i.longitude),Ge(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return qy(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[Zs]?.arrayValue,h=c[Zs]?.arrayValue,d=Ce(l?.values?.length||0,h?.values?.length||0);return d!==0?d:qy(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Vs.mapValue&&a===Vs.mapValue)return 0;if(i===Vs.mapValue)return 1;if(a===Vs.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let p=ru(c[d],h[d]);if(p!==0)return p;let E=Pt(o[c[d]],l[h[d]]);if(E!==0)return E}return Ce(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return dD(r,e);case 12:return pD(r,e);case 10:return gD(r,e);default:throw ie(23264,{ve:t})}}function ou(r){let e;return e=Lr(r)?r.mapValue.fields[ss].integerValue:r.integerValue||r.doubleValue,Ge(e)}function hD(r){return r.mapValue.fields[or].stringValue}function uu(r,e){if(hn(r)||hn(e))return BD(r,e);let t=ou(r),n=ou(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:Ce(t,n)}function BD(r,e){let t=Hy(r),n=Hy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Hy(r){return hn(r)?ke.fromString(hD(r)):ke.fromNumber(ou(r))}function jy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Ce(r,e);let t=ar(r),n=ar(e),s=Ce(t.seconds,n.seconds);return s!==0?s:Ce(t.nanos,n.nanos)}function qy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Pt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return Ce(t.length,n.length)}function dD(r,e){let t=r.mapValue.fields?.[tr].mapValue?.fields?.[su],n=e.mapValue.fields?.[tr].mapValue?.fields?.[su],s=r.mapValue.fields?.[tr].mapValue?.fields?.[iu],i=e.mapValue.fields?.[tr].mapValue?.fields?.[iu],a=uu(t,n);return a!==0?a:uu(s,i)}function Ky(r){if("bytesValue"in r)return{subtype:0,bytes:Cn(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Ba],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=Cn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:xe.fromUint8Array(a)}}function fD(r,e){let t=Ky(r),n=Ky(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function pD(r,e){let t=r.mapValue.fields,n=t?.[Nn]?.mapValue?.fields?.[la]?.stringValue??"",s=t?.[Nn]?.mapValue?.fields?.[ha]?.stringValue??"",i=e.mapValue.fields,a=i?.[Nn]?.mapValue?.fields?.[la]?.stringValue??"",o=i?.[Nn]?.mapValue?.fields?.[ha]?.stringValue??"",c=ru(n,a);return c!==0?c:Ce(s,o)}function gD(r,e){return ru(r.mapValue.fields?.[ei]?.stringValue??"",e.mapValue.fields?.[ei]?.stringValue??"")}function da(r){return ff(r)}function ff(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=ar(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return Cn(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return te.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=ff(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${ff(t.fields[a])}`;return s+"}"})(r.mapValue):ie(61005,{value:r})}function Rl(r){switch(nt(r)){case 0:case 2:return 4;case 3:return hn(r)?16:8;case 4:case 11:return 16;case 6:let e=Vu(r);return e?16+Rl(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?Cn(r.bytesValue).approximateByteSize():$y(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Rl(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return $y(r.mapValue);default:throw ie(13486,{value:r})}}function $y(r){let e=0;return rs(r.fields,(t,n)=>{e+=t.length+Rl(n)}),e}function ti(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function On(r){return!!r&&"integerValue"in r}function kn(r){return!!r&&"doubleValue"in r}function hn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Xs(e)===1&&e[or]&&!!e[or].stringValue}function Lr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Xs(e)===1&&e[ss]?.integerValue!==void 0}function cr(r){return On(r)||kn(r)||!!r&&Lr(r)||!!r&&hn(r)}function Vr(r){return!!r&&"arrayValue"in r}function Xt(r){return!!r&&"nullValue"in r}function Ct(r){return!(!kn(r)||!isNaN(Number(r.doubleValue)))||!(!hn(r)||hD(r)!=="NaN")}function js(r){return!!r&&"mapValue"in r}function Gu(r){if(!r.mapValue?.fields)return fe.we;let e=r.mapValue.fields,t=e[qh]?.stringValue;if(t&&Uy[t])return Uy[t];if(Xs(e)===1){let n=Object.keys(e);return lD[n[0]]??fe.we}return fe.we}function pf(r){return(r?.mapValue?.fields||{})[qh]?.stringValue===Kh}function gf(r){return(r?.mapValue?.fields||{})[Zs]?.arrayValue}function Jo(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return rs(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Jo(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Jo(r.arrayValue.values[t]);return e}return{...r}}function Yv(r){if("nullValue"in r)return ur;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return ti(Fr.empty(),te.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return ie(35942,{value:r});switch(Gu(r)){case fe.ge:return aD;case fe.Ie:return oD;case fe.Ve:return uD;case fe.de:return{bytesValue:""};case fe.Pe:return cD;case fe.Re:case fe.Ae:return{doubleValue:NaN};case fe.fe:return ym;case fe.me:return wm;default:return{mapValue:{}}}}function Xv(r){if("nullValue"in r)return ym;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return uD;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return ti(Fr.empty(),te.empty());if("referenceValue"in r)return oD;if("geoPointValue"in r)return cD;if("arrayValue"in r)return aD;if(!("mapValue"in r))return ie(61959,{value:r});switch(Gu(r)){case fe.ge:return{mapValue:{}};case fe.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case fe.Ve:return{stringValue:""};case fe.de:return ti(Fr.empty(),te.empty());case fe.Pe:return{arrayValue:{}};case fe.Re:case fe.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case fe.fe:return{booleanValue:!1};case fe.me:return Vs;default:return wm}}function Jy(r,e){let t=Pt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function zy(r,e){let t=Pt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wt=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Jo(t)}setAll(e){let t=tt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=Jo(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ln(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];js(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){rs(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Jo(this.value))}};function mD(r){let e=[];return rs(r.fields,(t,n)=>{let s=new tt([t]);if(js(n)&&!(function(a){return Qv.has(Gu(a))})(n)){let i=mD(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Yt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dm(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ca(e)?"-0":e}}function na(r){return{integerValue:""+r}}function $h(r,e,t){return sD(e)?na(e):Dm(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fa=class{constructor(){this._=void 0}};function Zv(r,e,t){return r instanceof ni?(function(s,i){let a={fields:{[eD]:{stringValue:Zw},[nD]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Hh(i)&&(i=Vu(i)),i&&(a.fields[tD]=i),{mapValue:a}})(t,e):r instanceof Mr?ED(r,e):r instanceof Gr?_D(r,e):r instanceof Ur?(function(s,i){let a=CD(s,i),o=Wy(a)+Wy(s.De);return hn(a)||hn(s.De)?{mapValue:{fields:{[or]:{stringValue:o.toString()}}}}:Lr(a)?kn(s.De)?{doubleValue:o}:On(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[ss]:na(o)}}}:On(a)&&(On(s.De)||Lr(s.De))?na(o):Dm(s.serializer,o)})(r,e):r instanceof ri?(function(s,i){return!cr(i)||Ct(s.De)?s.De:Ct(i)?i:uu(s.De,i)<0?s.De:i})(r,e):r instanceof si?(function(s,i){return!cr(i)||Ct(s.De)?s.De:Ct(i)?i:uu(s.De,i)>0?s.De:i})(r,e):void 0}function eS(r,e,t){return r instanceof Mr?ED(r,e):r instanceof Gr?_D(r,e):t}function CD(r,e){return r instanceof Ur?cr(e)?e:{integerValue:0}:null}var ni=class extends fa{},Mr=class extends fa{constructor(e){super(),this.elements=e}};function ED(r,e){let t=yD(e);for(let n of r.elements)t.some(s=>ln(s,n))||t.push(n);return{arrayValue:{values:t}}}var Gr=class extends fa{constructor(e){super(),this.elements=e}};function _D(r,e){let t=yD(e);for(let n of r.elements)t=t.filter(s=>!ln(s,n));return{arrayValue:{values:t}}}var cu=class extends fa{constructor(e,t){super(),this.serializer=e,this.De=t}},Ur=class extends cu{},ri=class extends cu{},si=class extends cu{};function Wy(r){return On(r)?Ge(r.integerValue):kn(r)?Ge(r.doubleValue):Lr(r)?Ge(r.mapValue.fields[ss].integerValue):hn(r)?parseFloat(r.mapValue.fields[or].stringValue):0}function yD(r){return Vr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mf=class{constructor(e,t){this.field=e,this.transform=t}};function tS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Mr&&s instanceof Mr||n instanceof Gr&&s instanceof Gr?aa(n.elements,s.elements,ln):n instanceof Ur&&s instanceof Ur||n instanceof ri&&s instanceof ri||n instanceof si&&s instanceof si?ln(n.De,s.De):n instanceof ni&&s instanceof ni})(r.transform,e.transform)}var Cf=class{constructor(e,t){this.version=e,this.transformResults=t}},Ut=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function _l(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var pa=class{};function wD(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new ii(r.key,Ut.none()):new Hr(r.key,r.data,Ut.none());{let t=r.data,n=wt.empty(),s=new Oe(tt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new En(r.key,n,new Yt(s.toArray()),Ut.none())}}function nS(r,e,t){r instanceof Hr?(function(s,i,a){let o=s.value.clone(),c=Yy(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof En?(function(s,i,a){if(!_l(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=Yy(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(DD(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function zo(r,e,t,n){return r instanceof Hr?(function(i,a,o,c){if(!_l(i.precondition,a))return o;let l=i.value.clone(),h=Xy(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof En?(function(i,a,o,c){if(!_l(i.precondition,a))return o;let l=Xy(i.fieldTransforms,c,a),h=a.data;return h.setAll(DD(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return _l(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function rS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=CD(n.transform,s||null);i!=null&&(t===null&&(t=wt.empty()),t.set(n.field,i))}return t||null}function Qy(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&aa(n,s,(i,a)=>tS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Hr=class extends pa{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},En=class extends pa{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function DD(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function Yy(r,e,t){let n=new Map;Y(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,eS(a,o,t[s]))}return n}function Xy(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,Zv(i,a,e))}return n}var ii=class extends pa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Pl=class extends pa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lr=class{constructor(e,t){this.position=e,this.inclusive=t}};function Zy(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=te.comparator(te.fromName(a.referenceValue),t.key):n=Pt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function ew(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!ln(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nl=class{},Te=class r extends Nl{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new yf(e,t,n):t==="array-contains"?new If(e,n):t==="in"?new Ol(e,n):t==="not-in"?new Tf(e,n):t==="array-contains-any"?new bf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new wf(e,n):new Df(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Pt(t,this.value)):t!==null&&nt(this.value)===nt(t)&&this.matchesComparison(Pt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Pe=class r extends Nl{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return ga(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function ga(r){return r.op==="and"}function Ef(r){return r.op==="or"}function Im(r){return ID(r)&&ga(r)}function ID(r){for(let e of r.filters)if(e instanceof Pe)return!1;return!0}function _f(r){if(r instanceof Te)return r.field.canonicalString()+r.op.toString()+da(r.value);if(Im(r))return r.filters.map(e=>_f(e)).join(",");{let e=r.filters.map(t=>_f(t)).join(",");return`${r.op}(${e})`}}function TD(r,e){return r instanceof Te?(function(n,s){return s instanceof Te&&n.op===s.op&&n.field.isEqual(s.field)&&ln(n.value,s.value)})(r,e):r instanceof Pe?(function(n,s){return s instanceof Pe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&TD(a,s.filters[o]),!0):!1})(r,e):void ie(19439)}function bD(r,e){let t=r.filters.concat(e);return Pe.create(t,r.op)}function AD(r){return r instanceof Te?(function(t){return`${t.field.canonicalString()} ${t.op} ${da(t.value)}`})(r):r instanceof Pe?(function(t){return t.op.toString()+" {"+t.getFilters().map(AD).join(" ,")+"}"})(r):"Filter"}var yf=class extends Te{constructor(e,t,n){super(e,t,n),this.key=te.fromName(n.referenceValue)}matches(e){let t=te.comparator(e.key,this.key);return this.matchesComparison(t)}},wf=class extends Te{constructor(e,t){super(e,"in",t),this.keys=vD("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Df=class extends Te{constructor(e,t){super(e,"not-in",t),this.keys=vD("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function vD(r,e){return(e.arrayValue?.values||[]).map(t=>te.fromName(t.referenceValue))}var If=class extends Te{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Vr(t)&&au(t.arrayValue,this.value)}},Ol=class extends Te{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&au(this.value.arrayValue,t)}},Tf=class extends Te{constructor(e,t){super(e,"not-in",t)}matches(e){if(au(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!au(this.value.arrayValue,t)}},bf=class extends Te{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Vr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>au(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function sS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pe=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Ve(0,0))}static max(){return new r(new Ve(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,pe.min(),pe.min(),pe.min(),wt.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,pe.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,pe.min(),pe.min(),wt.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,pe.min(),pe.min(),wt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(pe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=wt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=wt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=pe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ma=-1,oi=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function Af(r){return r.fields.find(e=>e.kind===2)}function Ps(r){return r.fields.filter(e=>e.kind!==2)}oi.UNKNOWN_ID=-1;var qs=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ca=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,Bn.min())}};function SD(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=pe.fromTimestamp(n===1e9?new Ve(t+1,0):new Ve(t,n));return new Bn(s,te.empty(),e)}function RD(r){return new Bn(r.readTime,r.key,ma)}var Bn=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(pe.min(),te.empty(),ma)}static max(){return new r(pe.max(),te.empty(),ma)}};function Tm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=te.comparator(r.documentKey,e.documentKey),t!==0?t:Ce(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function Sf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new vf(r,e,t,n,s,i,a)}function kl(r){let e=le(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>_f(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),jh(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>da(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>da(n)).join(",")),e.Me=t}return e.Me}function bm(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!sS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!TD(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!ew(r.startAt,e.startAt)&&ew(r.endAt,e.endAt)}function Zn(r){return!!r.isCorePipeline}function Am(r){return!!r.path&&te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function xl(r,e){return r.filters.filter(t=>t instanceof Te&&t.field.isEqual(e))}function tw(r,e,t){let n=ur,s=!0;for(let i of xl(r,e)){let a=ur,o=!0;switch(i.op){case"<":case"<=":a=Yv(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=ym}Jy({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];Jy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function nw(r,e,t){let n=Vs,s=!0;for(let i of xl(r,e)){let a=Vs,o=!0;switch(i.op){case">=":case">":a=Xv(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=wm}zy({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];zy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ui=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function PD(r,e,t,n,s,i,a,o){return new ui(r,e,t,n,s,i,a,o)}function Ga(r){return new ui(r)}function rw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function iS(r){return te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function vm(r){return r.collectionGroup!==null}function ra(r){let e=le(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Oe(tt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new ai(i,n))}),t.has(tt.keyField().canonicalString())||e.Ne.push(new ai(tt.keyField(),n))}return e.Ne}function Zt(r){let e=le(r);return e.Be||(e.Be=aS(e,ra(r))),e.Be}function aS(r,e){if(r.limitType==="F")return Sf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new ai(s.field,i)});let t=r.endAt?new lr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new lr(r.startAt.position,r.startAt.inclusive):null;return Sf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Jh(r,e){let t=r.filters.concat([e]);return new ui(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Fl(r,e,t){return new ui(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function oS(r,e){return bm(Zt(r),Zt(e))&&r.limitType===e.limitType}function Wo(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>AD(s)).join(", ")}]`),jh(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>da(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>da(s)).join(",")),`Target(${n})`})(Zt(r))}; limitType=${r.limitType})`}function zh(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):te.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of ra(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=Zy(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,ra(n),s)||n.endAt&&!(function(a,o,c){let l=Zy(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,ra(n),s))})(r,e)}function Sm(r){return(e,t)=>{let n=!1;for(let s of ra(r)){let i=uS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function uS(r,e,t){let n=r.field.isKeyField()?te.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?Pt(c,l):ie(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ie(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ze,ve;function cS(r){switch(r){case U.OK:return ie(64938);case U.CANCELLED:case U.UNKNOWN:case U.DEADLINE_EXCEEDED:case U.RESOURCE_EXHAUSTED:case U.INTERNAL:case U.UNAVAILABLE:case U.UNAUTHENTICATED:return!1;case U.INVALID_ARGUMENT:case U.NOT_FOUND:case U.ALREADY_EXISTS:case U.PERMISSION_DENIED:case U.FAILED_PRECONDITION:case U.ABORTED:case U.OUT_OF_RANGE:case U.UNIMPLEMENTED:case U.DATA_LOSS:return!0;default:return ie(15467,{code:r})}}function ND(r){if(r===void 0)return Qe("GRPC error has no .code"),U.UNKNOWN;switch(r){case Ze.OK:return U.OK;case Ze.CANCELLED:return U.CANCELLED;case Ze.UNKNOWN:return U.UNKNOWN;case Ze.DEADLINE_EXCEEDED:return U.DEADLINE_EXCEEDED;case Ze.RESOURCE_EXHAUSTED:return U.RESOURCE_EXHAUSTED;case Ze.INTERNAL:return U.INTERNAL;case Ze.UNAVAILABLE:return U.UNAVAILABLE;case Ze.UNAUTHENTICATED:return U.UNAUTHENTICATED;case Ze.INVALID_ARGUMENT:return U.INVALID_ARGUMENT;case Ze.NOT_FOUND:return U.NOT_FOUND;case Ze.ALREADY_EXISTS:return U.ALREADY_EXISTS;case Ze.PERMISSION_DENIED:return U.PERMISSION_DENIED;case Ze.FAILED_PRECONDITION:return U.FAILED_PRECONDITION;case Ze.ABORTED:return U.ABORTED;case Ze.OUT_OF_RANGE:return U.OUT_OF_RANGE;case Ze.UNIMPLEMENTED:return U.UNIMPLEMENTED;case Ze.DATA_LOSS:return U.DATA_LOSS;default:return ie(39323,{code:r})}}(ve=Ze||(Ze={}))[ve.OK=0]="OK",ve[ve.CANCELLED=1]="CANCELLED",ve[ve.UNKNOWN=2]="UNKNOWN",ve[ve.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ve[ve.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ve[ve.NOT_FOUND=5]="NOT_FOUND",ve[ve.ALREADY_EXISTS=6]="ALREADY_EXISTS",ve[ve.PERMISSION_DENIED=7]="PERMISSION_DENIED",ve[ve.UNAUTHENTICATED=16]="UNAUTHENTICATED",ve[ve.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ve[ve.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ve[ve.ABORTED=10]="ABORTED",ve[ve.OUT_OF_RANGE=11]="OUT_OF_RANGE",ve[ve.UNIMPLEMENTED=12]="UNIMPLEMENTED",ve[ve.INTERNAL=13]="INTERNAL",ve[ve.UNAVAILABLE=14]="UNAVAILABLE",ve[ve.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _n=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){rs(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return Qw(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lS=new Ue(te.comparator);function st(){return lS}var OD=new Ue(te.comparator);function Os(...r){let e=OD;for(let t of r)e=e.insert(t.key,t);return e}function kD(r){let e=OD;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function on(){return Qo()}function xD(){return Qo()}function Qo(){return new _n(r=>r.toString(),(r,e)=>r.isEqual(e))}var hS=new Ue(te.comparator),BS=new Oe(te.comparator);function ye(...r){let e=BS;for(let t of r)e=e.add(t);return e}var dS=new Oe(Ce);function Rm(){return dS}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fS=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pS(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gS=new Qn([4294967295,4294967295],0);function sw(r){let e=pS().encode(r),t=new xd;return t.update(e),new Uint8Array(t.digest())}function iw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Qn([t,n],0),new Qn([s,i],0)]}var Pf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ms(`Invalid padding: ${t}`);if(n<0)throw new Ms(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ms(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ms(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Qn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Qn.fromNumber(n)));return s.compare(gS)===1&&(s=new Qn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=sw(e),[n,s]=iw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=sw(e),[n,s]=iw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Ms=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ea=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,lu.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(pe.min(),s,new Ue(Ce),st(),st(),ye())}},lu=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,ye(),ye(),ye())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sa=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},Ll=class{constructor(e,t){this.targetId=e,this.Ge=t}},Vl=class{constructor(e,t,n=xe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},Ml=class{constructor(e){this.targetId=e,this.je=0,this.ze=aw(),this.He=xe.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=ye(),t=ye(),n=ye();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ie(38017,{changeType:i})}}),new lu(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=aw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Y(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},Go="WatchChangeAggregator",Nf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=st(),this.Et=hl(),this.ht=st(),this.Tt=hl(),this.Pt=new Ue(Ce)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ie(56790,{state:e.state})}else $(Go,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Zn(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Am(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new te(Zn(i)?be.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Dt.newNoDocument(a,pe.min()))}else Y(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}fS?.o((function(h,d,p,E,g){let N={localCacheCount:h,existenceFilterCount:d.count,databaseId:p.database,projectId:p.projectId},L=d.unchangedNames;return L&&(N.bloomFilter={applied:g===0,hashCount:L?.hashCount??0,bitmapLength:L?.bits?.bitmap?.length??0,padding:L?.bits?.padding??0,mightContain:z=>E?.mightContain(z)??!1}),N})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=Cn(n).toUint8Array()}catch(c){if(c instanceof vl)return cn("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Pf(a,s,i)}catch(c){return cn(c instanceof Ms?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=Zn(o.target)?be.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new te(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Dt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=ye();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Ea(e,t,this.Pt,this.lt,this.ht,n);return this.lt=st(),this.Et=hl(),this.ht=st(),this.Tt=hl(),this.Pt=new Ue(Ce),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void $(Go,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Zn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Zn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):$(Go,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||($(Go,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Ml(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Oe(Ce),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Oe(Ce),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||$(Go,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Ml(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function hl(){return new Ue(te.comparator)}function aw(){return new Ue(te.comparator)}var mS={asc:"ASCENDING",desc:"DESCENDING"},CS={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},ES={and:"AND",or:"OR"},Of=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function kf(r,e){return r.useProto3Json||jh(e)?e:{value:e}}function Ks(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Pm(r){let e=ar(r);return new Ve(e.seconds,e.nanos)}function xf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function yl(r,e){return Ks(r,e.toTimestamp())}function Ft(r){return Y(!!r,49232),pe.fromTimestamp(Pm(r))}function Nm(r,e){return Ff(r,e).canonicalString()}function Ff(r,e){let t=(function(s){return new be(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function FD(r){let e=be.fromString(r);return Y($D(e),10190,{key:e.toString()}),e}function hu(r,e){return Nm(r.databaseId,e.path)}function $s(r,e){let t=FD(e);if(t.get(1)!==r.databaseId.projectId)throw new W(U.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new W(U.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new te(MD(t))}function LD(r,e){return Nm(r.databaseId,e)}function VD(r){let e=FD(r);return e.length===4?be.emptyPath():MD(e)}function Lf(r){return new be(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function MD(r){return Y(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function ow(r,e,t){return{name:hu(r,e),fields:t.value.mapValue.fields}}function _S(r,e,t){let n=$s(r,e.name),s=Ft(e.updateTime),i=e.createTime?Ft(e.createTime):pe.min(),a=new wt({mapValue:{fields:e.fields}}),o=Dt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function yS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ie(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(Y(h===void 0||typeof h=="string",58123),xe.fromBase64String(h||"")):(Y(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),xe.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?U.UNKNOWN:ND(l.code);return new W(h,l.message||"")})(a);t=new Vl(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=$s(r,n.document.name),i=Ft(n.document.updateTime),a=n.document.createTime?Ft(n.document.createTime):pe.min(),o=new wt({mapValue:{fields:n.document.fields}}),c=Dt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new sa(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=$s(r,n.document),i=n.readTime?Ft(n.readTime):pe.min(),a=Dt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new sa([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=$s(r,n.document),i=n.removedTargetIds||[];t=new sa([],i,s,null)}else{if(!("filter"in e))return ie(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Rf(s,i),o=n.targetId;t=new Ll(o,a)}}return t}function Gl(r,e){let t;if(e instanceof Hr)t={update:ow(r,e.key,e.value)};else if(e instanceof ii)t={delete:hu(r,e.key)};else if(e instanceof En)t={update:ow(r,e.key,e.data),updateMask:AS(e.fieldMask)};else{if(!(e instanceof Pl))return ie(16599,{Lt:e.type});t={verify:hu(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof ni)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Mr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Gr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Ur)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof ri)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof si)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw ie(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:yl(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ie(27497)})(r,e.precondition)),t}function Vf(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?Ut.updateTime(Ft(i.updateTime)):i.exists!==void 0?Ut.exists(i.exists):Ut.none()})(e.currentDocument):Ut.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)Y(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new ni;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new Mr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new Gr(h)}else"increment"in o?c=new Ur(a,o.increment):"minimum"in o?c=new ri(a,o.minimum):"maximum"in o?c=new si(a,o.maximum):ie(16584,{proto:o});let l=tt.fromServerFormat(o.fieldPath);return new mf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=$s(r,e.update.name),i=new wt({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Yt(l.map(h=>tt.fromServerFormat(h)))})(e.updateMask);return new En(s,i,a,t,n)}return new Hr(s,i,t,n)}if(e.delete){let s=$s(r,e.delete);return new ii(s,t)}if(e.verify){let s=$s(r,e.verify);return new Pl(s,t)}return ie(1463,{proto:e})}function wS(r,e){return r&&r.length>0?(Y(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Ft(s.updateTime):Ft(i);return a.isEqual(pe.min())&&(a=Ft(i)),new Cf(a,s.transformResults||[])})(t,e))):[]}function GD(r,e){return{documents:[LD(r,e.path)]}}function UD(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=LD(r,s);let i=(function(l){if(l.length!==0)return KD(Pe.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(p){return{field:Yi(p.field),direction:IS(p.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=kf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function HD(r){let e=VD(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){Y(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let p=qD(d);return p instanceof Pe&&Im(p)?p.getFilters():[p]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(p=>(function(g){return new ai(Xi(g.field),(function(L){switch(L){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(p))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let p;return p=typeof d=="object"?d.value:d,jh(p)?null:p})(t.limit));let c=null;t.startAt&&(c=(function(d){let p=!!d.before,E=d.values||[];return new lr(E,p)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let p=!d.before,E=d.values||[];return new lr(E,p)})(t.endAt)),PD(e,s,a,i,o,"F",c,l)}function DS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function jD(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function qD(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Xi(t.unaryFilter.field);return Te.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Xi(t.unaryFilter.field);return Te.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Xi(t.unaryFilter.field);return Te.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Xi(t.unaryFilter.field);return Te.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Te.create(Xi(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Pe.create(t.compositeFilter.filters.map(n=>qD(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(r):ie(30097,{filter:r})}function IS(r){return mS[r]}function TS(r){return CS[r]}function bS(r){return ES[r]}function Yi(r){return{fieldPath:r.canonicalString()}}function Xi(r){return tt.fromServerFormat(r.fieldPath)}function KD(r){return r instanceof Te?(function(t){if(t.op==="=="){if(Ct(t.value))return{unaryFilter:{field:Yi(t.field),op:"IS_NAN"}};if(Xt(t.value))return{unaryFilter:{field:Yi(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ct(t.value))return{unaryFilter:{field:Yi(t.field),op:"IS_NOT_NAN"}};if(Xt(t.value))return{unaryFilter:{field:Yi(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Yi(t.field),op:TS(t.op),value:t.value}}})(r):r instanceof Pe?(function(t){let n=t.getFilters().map(s=>KD(s));return n.length===1?n[0]:{compositeFilter:{op:bS(t.op),filters:n}}})(r):ie(54877,{filter:r})}function AS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function $D(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function JD(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Bu(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function Ul(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wh(r){return new Of(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ya=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ln=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new W(U.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(xe.fromBase64String(e),t)}catch(n){throw new W(U.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(xe.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Lu(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Ln._jsonSchemaVersion="firestore/bytes/1.0",Ln._jsonSchema={type:Ye("string",Ln._jsonSchemaVersion),bytes:Ye("string"),subtype:{...Ye("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wa=class{constructor(e){this.stringValue=e,this.value=ke.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ci=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new W(U.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new tt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function zD(){return new ci(oa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Da=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nr=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new W(U.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new W(U.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ce(this._lat,e._lat)||Ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(Lu(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};nr._jsonSchemaVersion="firestore/geoPoint/1.0",nr._jsonSchema={type:Ye("string",nr._jsonSchemaVersion),latitude:Ye("number"),longitude:Ye("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ia=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var li=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};li.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hi=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};hi.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};gt.UNAUTHENTICATED=new gt(null),gt.GOOGLE_CREDENTIALS=new gt("google-credentials-uid"),gt.FIRST_PARTY=new gt("first-party-uid"),gt.MOCK_USER=new gt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var un=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mf=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Hl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(gt.UNAUTHENTICATED))}shutdown(){}};var jl=class{constructor(e){this.Qt=e,this.currentUser=gt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Y(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new un;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new un,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{$("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):($("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new un)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?($("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Y(typeof n.accessToken=="string",31837,{Gt:n}),new Mf(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return Y(e===null||typeof e=="string",2055,{jt:e}),new gt(e)}},Gf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=gt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Uf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Gf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(gt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},ql=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Kl=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,zt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Y(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return $("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,$("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{$("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):$("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new ql(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Y(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new ql(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function WD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hf=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uw="ConnectivityMonitor",$l=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){$(uw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){$(uw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bl=null;function jf(){return Bl===null?Bl=(function(){return 268435456+Math.round(2147483648*Math.random())})():Bl++,"0x"+Bl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nf="RestConnection",vS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},qf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Sl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=jf(),o=this.An(e,t.toUriEncodedString());$(nf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=ds(l);return this.dn(e,o,c,n,h).then(d=>($(nf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw cn(nf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ma})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=vS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kf=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vt="WebChannelConnection",Uo=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},Jl=class r extends qf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Md();Uo(e,Vd.STAT_EVENT,t=>{t.stat===el.PROXY?$(vt,"STAT_EVENT: detected buffering proxy"):t.stat===el.NOPROXY&&$(vt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=jf();return new Promise((o,c)=>{let l=new Fd;l.setWithCredentials(!0),l.listenOnce(Ld.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case ko.NO_ERROR:let d=l.getResponseJson();$(vt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case ko.TIMEOUT:$(vt,`RPC '${e}' ${a} timed out`),c(new W(U.DEADLINE_EXCEEDED,"Request time out"));break;case ko.HTTP_ERROR:let p=l.getStatus();if($(vt,`RPC '${e}' ${a} failed with status:`,p,"response text:",l.getResponseText()),p>0){let E=l.getResponseJson();Array.isArray(E)&&(E=E[0]);let g=E?.error;if(g&&g.status&&g.message){let N=(function(z){let ee=z.toLowerCase().replace(/_/g,"-");return Object.values(U).indexOf(ee)>=0?ee:U.UNKNOWN})(g.status);c(new W(N,g.message))}else c(new W(U.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new W(U.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{$(vt,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);$(vt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=jf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");$(vt,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,p=!1,E=new Kf({mn:g=>{p?$(vt,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||($(vt,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),$(vt,`RPC '${e}' stream ${s} sending:`,g),h.send(g))},pn:()=>h.close()});return Uo(h,Vi.EventType.OPEN,()=>{p||($(vt,`RPC '${e}' stream ${s} transport opened.`),E.Dn())}),Uo(h,Vi.EventType.CLOSE,()=>{p||(p=!0,$(vt,`RPC '${e}' stream ${s} transport closed`),E.Fn(),this.qn(h))}),Uo(h,Vi.EventType.ERROR,g=>{p||(p=!0,cn(vt,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),E.Fn(new W(U.UNAVAILABLE,"The operation could not be completed")))}),Uo(h,Vi.EventType.MESSAGE,g=>{if(!p){let N=g.data[0];Y(!!N,16349);let L=N,z=L?.error||L[0]?.error;if(z){$(vt,`RPC '${e}' stream ${s} received error:`,z);let ee=z.status,Q=(function(de){let b=Ze[de];if(b!==void 0)return ND(b)})(ee),Be=z.message;ee==="NOT_FOUND"&&Be.includes("database")&&Be.includes("does not exist")&&Be.includes(this.databaseId.database)&&cn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Q===void 0&&(Q=U.INTERNAL,Be="Unknown error status: "+ee+" with message "+z.message),p=!0,E.Fn(new W(Q,Be)),h.close()}else $(vt,`RPC '${e}' stream ${s} received:`,N),E.On(N)}}),r.Nn(),setTimeout(()=>{E.Cn()},0),E}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Gd()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SS(r){return new Jl(r)}Jl.Bn=!1;var zl=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&$("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cw="PersistentStream",Wl=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new zl(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===U.RESOURCE_EXHAUSTED?(Qe(t.toString()),Qe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===U.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new W(U.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return $(cw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():($(cw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},$f=class extends Wl{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=yS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return pe.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?pe.min():a.readTime?Ft(a.readTime):pe.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Lf(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=Zn(c)?{pipelineQuery:jD(i,c)}:Am(c)?{documents:GD(i,c)}:{query:UD(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=xf(i,a.resumeToken);let l=kf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(pe.min())>0){o.readTime=Ks(i,a.snapshotVersion.toTimestamp());let l=kf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=DS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Lf(this.serializer),t.removeTarget=e,this.Pr(t)}},Jf=class extends Wl{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return Y(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Y(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){Y(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=wS(e.writeResults,e.commitTime),n=Ft(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Lf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Gl(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zf=class{},Wf=class extends zf{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new W(U.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Ff(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new W(U.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Ff(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new W(U.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function RS(r,e,t,n){return new Wf(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PS="ComponentProvider",lw=new Map;function NS(r,e,t,n,s){return new Bf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,WD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hw={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},QD=41943040,Gt=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};Gt.DEFAULT_COLLECTION_PERCENTILE=10,Gt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Gt.DEFAULT=new Gt(QD,Gt.DEFAULT_COLLECTION_PERCENTILE,Gt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Gt.DISABLED=new Gt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var St=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};St.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ql=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function is(r){if(r.code!==U.FAILED_PRECONDITION||r.message!==YD)throw r;$("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qt="SimpleDb",Yl=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new Js(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new un,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new Js(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=Om(n.target.error);this.$r.reject(new Js(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||($(Qt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Yf(t)}},jr=class r{static delete(e){return $(Qt,"Removing database:",e),ks(kB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!pc())return!1;if(r.Qr())return!0;let e=ze(),t=r.qr(e),n=0<t&&t<10,s=XD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(ze())===12.2&&Qe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||($(Qt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new Js(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new W(U.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new W(U.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new Js(e,a))},s.onupgradeneeded=i=>{$(Qt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{$(Qt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=Yl.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),k.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if($(Qt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function XD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Qf=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return ks(this.Yr.delete())}},Js=class extends W{constructor(e,t){super(U.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function as(r){return r.name==="IndexedDbTransactionError"}var Yf=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?($(Qt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):($(Qt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),ks(n)}add(e){return $(Qt,"ADD",this.store.name,e,e),ks(this.store.add(e))}get(e){return ks(this.store.get(e)).next(t=>(t===void 0&&(t=null),$(Qt,"GET",this.store.name,e,t),t))}delete(e){return $(Qt,"DELETE",this.store.name,e),ks(this.store.delete(e))}count(){return $(Qt,"COUNT",this.store.name),ks(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new k((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new k((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){$(Qt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new k((n,s)=>{t.onerror=i=>{let a=Om(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new k((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new Qf(o),l=t(o.primaryKey,o.value,c);if(l instanceof k){let h=l.catch(d=>(c.done(),k.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>k.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function ks(r){return new k((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=Om(n.target.error);t(s)}})}var Bw=!1;function Om(r){let e=jr.qr(ze());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new W("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Bw||(Bw=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dw="LruGarbageCollector",ZD=1048576;function fw([r,e],[t,n]){let s=Ce(r,t);return s===0?Ce(e,n):s}var Xf=class{constructor(e){this.ui=e,this.buffer=new Oe(fw),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();fw(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},Xl=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){$(dw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){as(t)?$(dw,"Ignoring IndexedDB error during garbage collection: ",t):await is(t)}await this.Ti(3e5)})}},Zf=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return k.resolve(St.Lr);let n=new Xf(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?($("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(hw)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?($("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),hw):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?($("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),Wi()<=Ie.DEBUG&&$("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function eI(r,e){return new Zf(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OS="firestore.googleapis.com",pw=!0,Zl=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new W(U.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=OS,this.ssl=pw}else this.host=e.host,this.ssl=e.ssl??pw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=QD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ZD)throw new W(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Xw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=WD(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new W(U.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},km=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Zl({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new W(U.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new W(U.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Zl(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Hl;switch(n.type){case"firstParty":return new Uf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new W(U.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=lw.get(t);n&&($(PS,"Removing Datastore"),lw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bi=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},it=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new rr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Lu(t,r._jsonSchema))return new r(e,n||null,new te(be.fromString(t.referencePath)))}};it._jsonSchemaVersion="firestore/documentReference/1.0",it._jsonSchema={type:Ye("string",it._jsonSchemaVersion),referencePath:Ye("string")};var rr=class r extends Bi{constructor(e,t,n){super(e,t,Ga(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new it(this.firestore,null,new te(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Uu(r,e,...t){if(r=je(r),Yw("collection","path",e),r instanceof km){let n=be.fromString(e,...t);return Vy(n),new rr(r,null,n)}{if(!(r instanceof it||r instanceof rr))throw new W(U.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return Vy(n),new rr(r.firestore,null,n)}}function yi(r,e,...t){if(r=je(r),arguments.length===1&&(e=ia.newId()),Yw("doc","path",e),r instanceof km){let n=be.fromString(e,...t);return Ly(n),new it(r,null,new te(n))}{if(!(r instanceof it||r instanceof rr))throw new W(U.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return Ly(n),new it(r.firestore,r instanceof rr?r.converter:null,new te(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ta=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var en=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Lu(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new W(U.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};en._jsonSchemaVersion="firestore/vectorValue/1.0",en._jsonSchema={type:Ye("string",en._jsonSchemaVersion),vectorValues:Ye("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kS=/^__.*__$/,ep=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new En(e,this.data,this.fieldMask,t,this.fieldTransforms):new Hr(e,this.data,t,this.fieldTransforms)}},eh=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new En(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function tI(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{dataSource:r})}}var tp=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return nh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(tI(this.dataSource)&&kS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},np=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Wh(e)}createContext(e,t,n,s=!1){return new tp({dataSource:e,methodName:t,targetDoc:n,path:tt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function xm(r){let e=r._freezeSettings(),t=Wh(r._databaseId);return new np(r._databaseId,!!e.ignoreUndefinedProperties,t)}function nI(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Fm("Data must be an object, but it was:",a,n);let o=aI(n,a),c,l;if(i.merge)c=new Yt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let p=hr(e,d,t);if(!a.contains(p))throw new W(U.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);cI(h,p)||h.push(p)}c=new Yt(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new ep(new wt(o),c,l)}var th=class r extends Da{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function rI(r,e,t,n){let s=r.createContext(1,e,t);Fm("Data must be an object, but it was:",s,n);let i=[],a=wt.empty();rs(n,(c,l)=>{let h=Lm(e,c,t);l=je(l);let d=s.childContextForFieldPath(h);if(l instanceof th)i.push(h);else{let p=qr(l,d);p!=null&&(i.push(h),a.set(h,p))}});let o=new Yt(i);return new eh(a,o,s.fieldTransforms)}function sI(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[hr(e,n,t)],c=[s];if(i.length%2!=0)throw new W(U.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)o.push(hr(e,i[p])),c.push(i[p+1]);let l=[],h=wt.empty();for(let p=o.length-1;p>=0;--p)if(!cI(l,o[p])){let E=o[p],g=c[p];g=je(g);let N=a.childContextForFieldPath(E);if(g instanceof th)l.push(E);else{let L=qr(g,N);L!=null&&(l.push(E),h.set(E,L))}}let d=new Yt(l);return new eh(h,d,a.fieldTransforms)}function iI(r,e,t,n=!1){return qr(t,r.createContext(n?4:3,e))}function qr(r,e,t){if(uI(r=je(r)))return Fm("Unsupported field value:",e,r),aI(r,e);if(r instanceof Da)return(function(s,i){if(!tI(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=qr(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=je(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return $h(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Ve.fromDate(s);return{timestampValue:Ks(i.serializer,o)}}if(s instanceof Ve){let o=new Ve(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ks(i.serializer,o)}}if(oI(s)){let o=Ve.fromInstant(s),c=new Ve(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:Ks(i.serializer,c)}}if(s instanceof nr)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Ln)return s.subtype===0?{bytesValue:xf(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Ba]:{bytesValue:xf(c,xe.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof it){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Nm(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof en)return(function(c,l){let h=c instanceof en?c.toArray():c;return{mapValue:{fields:{[qh]:{stringValue:Kh},[Zs]:{arrayValue:{values:h.map(p=>{if(typeof p!="number")throw l.createError("VectorValues must only contain numeric values.");return Dm(l.serializer,p)})}}}}}})(s,i);if(s instanceof Ta)return(function(c){return{mapValue:{fields:{[Nn]:{mapValue:{fields:{[la]:{stringValue:c.pattern},[ha]:{stringValue:c.options}}}}}}}})(s);if(s instanceof _a)return(function(c){return{mapValue:{fields:{[ei]:{stringValue:c.value}}}}})(s);if(s instanceof Ia)return(function(c){return{mapValue:{fields:{[ss]:na(c.value)}}}})(s);if(s instanceof wa)return(function(c){return{mapValue:{fields:{[or]:{stringValue:c.stringValue}}}}})(s);if(s instanceof ya)return(function(c){return{mapValue:{fields:{[tr]:{mapValue:{fields:{[su]:na(c.seconds),[iu]:na(c.increment)}}}}}}})(s);if(s instanceof hi)return(function(){return{mapValue:{fields:{[_m]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof li)return(function(){return{mapValue:{fields:{[Mu]:{nullValue:"NULL_VALUE"}}}}})();if(JD(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Fu(s)}`)})(r,e)}function aI(r,e){let t={};return Qw(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):rs(r,(n,s)=>{let i=qr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function oI(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function uI(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Ve||r instanceof nr||r instanceof Ln||r instanceof it||r instanceof Da||r instanceof en||r instanceof hi||r instanceof li||r instanceof Ia||r instanceof wa||r instanceof Ta||r instanceof _a||r instanceof ya||oI(r)||JD(r))}function Fm(r,e,t){if(!uI(t)||!xu(t)){let n=Fu(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function hr(r,e,t){if((e=je(e))instanceof ci)return e._internalPath;if(typeof e=="string")return Lm(r,e);throw nh("Field path arguments must be of type string or ",r,!1,void 0,t)}var xS=new RegExp("[~\\*/\\[\\]]");function Lm(r,e,t){if(e.search(xS)>=0)throw nh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new ci(...e.split("."))._internalPath}catch{throw nh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function nh(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new W(U.INVALID_ARGUMENT,o+r+c)}function cI(r,e){return r.some(t=>t.isEqual(e))}function FS(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=wt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&xu(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=qr(a,t)??void 0),o&&n.set(tt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(Ww(n,(a,o)=>[tt.fromServerFormat(o),a!==void 0?qr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!xu(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function lI(r){return new en(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(r){let e;return r instanceof Vn?r:(e=xu(r)?GS(r):r instanceof Array?US(r):hI(r,void 0),e)}function rf(r){if(r instanceof Vn)return r;if(r instanceof en)return du(r);if(Array.isArray(r))return du(lI(r));throw new Error("Unsupported value: "+typeof r)}function Qh(r){return iD(r)?VS(r):Z(r)}var Vn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new H("add",[this,Z(e)],"add")}asBoolean(){if(this instanceof $r)return this;if(this instanceof di)return new sh(this);if(this instanceof Kr)return new ip(this);if(this instanceof H)return new rh(this);throw new W("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new H("subtract",[this,Z(e)],"subtract")}multiply(e){return new H("multiply",[this,Z(e)],"multiply")}divide(e){return new H("divide",[this,Z(e)],"divide")}mod(e){return new H("mod",[this,Z(e)],"mod")}equal(e){return new H("equal",[this,Z(e)],"equal").asBoolean()}notEqual(e){return new H("not_equal",[this,Z(e)],"notEqual").asBoolean()}lessThan(e){return new H("less_than",[this,Z(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new H("less_than_or_equal",[this,Z(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new H("greater_than",[this,Z(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new H("greater_than_or_equal",[this,Z(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>Z(s));return new H("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new H("array_contains",[this,Z(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Gs(e.map(Z),"arrayContainsAll"):e;return new H("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Gs(e.map(Z),"arrayContainsAny"):e;return new H("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new H("array_reverse",[this])}arrayLength(){return new H("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Gs(e.map(Z),"equalAny"):e;return new H("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Gs(e.map(Z),"notEqualAny"):e;return new H("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new H("exists",[this],"exists").asBoolean()}charLength(){return new H("char_length",[this],"charLength")}like(e){return new H("like",[this,Z(e)],"like").asBoolean()}regexContains(e){return new H("regex_contains",[this,Z(e)],"regexContains").asBoolean()}regexFind(e){return new H("regex_find",[this,Z(e)],"regexFind")}regexFindAll(e){return new H("regex_find_all",[this,Z(e)],"regexFindAll")}regexMatch(e){return new H("regex_match",[this,Z(e)],"regexMatch").asBoolean()}stringContains(e){return new H("string_contains",[this,Z(e)],"stringContains").asBoolean()}startsWith(e){return new H("starts_with",[this,Z(e)],"startsWith").asBoolean()}endsWith(e){return new H("ends_with",[this,Z(e)],"endsWith").asBoolean()}toLower(){return new H("to_lower",[this],"toLower")}toUpper(){return new H("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(Z(e)),new H("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(Z(e)),new H("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(Z(e)),new H("rtrim",t,"rtrim")}type(){return new H("type",[this])}isType(e){return new H("is_type",[this,du(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(Z);return new H("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new H("string_index_of",[this,Z(e)],"stringIndexOf")}stringRepeat(e){return new H("string_repeat",[this,Z(e)],"stringRepeat")}stringReplaceAll(e,t){return new H("string_replace_all",[this,Z(e),Z(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new H("string_replace_one",[this,Z(e),Z(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(Z);return new H("concat",[this,...n],"concat")}reverse(){return new H("reverse",[this],"reverse")}arrayFilter(e,t){return new H("array_filter",[this,Z(e),t],"arrayFilter")}arrayTransform(e,t){return new H("array_transform",[this,Z(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new H("array_transform",[this,Z(e),Z(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,Z(e)];return t!==void 0&&n.push(Z(t)),new H("array_slice",n,"arraySlice")}arrayFirst(){return new H("array_first",[this],"arrayFirst")}arrayFirstN(e){return new H("array_first_n",[this,Z(e)],"arrayFirstN")}arrayLast(){return new H("array_last",[this],"arrayLast")}arrayLastN(e){return new H("array_last_n",[this,Z(e)],"arrayLastN")}arrayMaximum(){return new H("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new H("maximum_n",[this,Z(e)],"arrayMaximumN")}arrayMinimum(){return new H("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new H("minimum_n",[this,Z(e)],"arrayMinimumN")}arrayIndexOf(e){return new H("array_index_of",[this,Z(e),Z("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new H("array_index_of",[this,Z(e),Z("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new H("array_index_of_all",[this,Z(e)],"arrayIndexOfAll")}byteLength(){return new H("byte_length",[this],"byteLength")}ceil(){return new H("ceil",[this])}floor(){return new H("floor",[this])}abs(){return new H("abs",[this])}exp(){return new H("exp",[this])}mapGet(e){return new H("map_get",[this,du(e)],"mapGet")}mapSet(e,t,...n){let s=[this,Z(e),Z(t),...n.map(Z)];return new H("map_set",s,"mapSet")}mapKeys(){return new H("map_keys",[this],"mapKeys")}mapValues(){return new H("map_values",[this],"mapValues")}mapEntries(){return new H("map_entries",[this],"mapEntries")}getField(e){return new H("get_field",[this,Z(e)],"get_field")}count(){return Wt._create("count",[this],"count")}sum(){return Wt._create("sum",[this],"sum")}average(){return Wt._create("average",[this],"average")}minimum(){return Wt._create("minimum",[this],"minimum")}maximum(){return Wt._create("maximum",[this],"maximum")}first(){return Wt._create("first",[this],"first")}last(){return Wt._create("last",[this],"last")}arrayAgg(){return Wt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Wt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Wt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new H("maximum",[this,...n.map(Z)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new H("minimum",[this,...n.map(Z)],"minimum")}vectorLength(){return new H("vector_length",[this],"vectorLength")}cosineDistance(e){return new H("cosine_distance",[this,rf(e)],"cosineDistance")}dotProduct(e){return new H("dot_product",[this,rf(e)],"dotProduct")}euclideanDistance(e){return new H("euclidean_distance",[this,rf(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new H("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new H("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new H("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new H("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new H("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new H("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new H("timestamp_add",[this,Z(e),Z(t)],"timestampAdd")}timestampSubtract(e,t){return new H("timestamp_subtract",[this,Z(e),Z(t)],"timestampSubtract")}timestampDiff(e,t){return new H("timestamp_diff",[this,Qh(e),Z(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new H("timestamp_extract",n,"timestampExtract")}documentId(){return new H("document_id",[this],"documentId")}parent(){return new H("parent",[this],"parent")}substring(e,t){let n=Z(e);return new H("substring",t===void 0?[this,n]:[this,n,Z(t)],"substring")}arrayGet(e){return new H("array_get",[this,Z(e)],"arrayGet")}isError(){return new H("is_error",[this],"isError").asBoolean()}ifError(e){let t=new H("if_error",[this,Z(e)],"ifError");return e instanceof $r?t.asBoolean():t}isAbsent(){return new H("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new H("map_remove",[this,Z(e)],"mapRemove")}mapMerge(e,...t){let n=Z(e),s=t.map(Z);return new H("map_merge",[this,n,...s],"mapMerge")}pow(e){return new H("pow",[this,Z(e)])}trunc(e){return e===void 0?new H("trunc",[this]):new H("trunc",[this,Z(e)],"trunc")}round(e){return e===void 0?new H("round",[this]):new H("round",[this,Z(e)],"round")}collectionId(){return new H("collection_id",[this])}length(){return new H("length",[this])}ln(){return new H("ln",[this])}sqrt(){return new H("sqrt",[this])}stringReverse(){return new H("string_reverse",[this])}ifAbsent(e){return new H("if_absent",[this,Z(e)],"ifAbsent")}ifNull(e){return new H("if_null",[this,Z(e)],"ifNull")}coalesce(e,...t){return new H("coalesce",[this,Z(e),...t.map(Z)],"coalesce")}join(e){return new H("join",[this,Z(e)],"join")}log10(){return new H("log10",[this])}arraySum(){return new H("sum",[this])}split(e){return new H("split",[this,Z(e)])}timestampTruncate(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new H("timestamp_trunc",n)}ascending(){return HS(this)}descending(){return jS(this)}as(e){return new sp(this,e,"as")}},Wt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new rp(this,e,"as")}over(e){return new op(this.name,this.params,new ap(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},rp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},sp=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Gs=class extends Vn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Kr=class extends Vn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new H("geo_distance",[this,Z(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function VS(r){return MS(r,"field")}function MS(r,e){return new Kr(typeof r=="string"?oa===r?zD()._internalPath:hr("field",r):r._internalPath,e)}var di=class r extends Vn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return Y(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,LS(this._protoValue)||(this._protoValue=qr(this.value,e))}};function du(r,e){return hI(r,"constant")}function hI(r,e){let t=new di(r,e);return typeof r=="boolean"?new sh(t):t}var H=class extends Vn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Nt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},$r=class r extends Vn{get _methodName(){return this._expr._methodName}countIf(){return Wt._create("count_if",[this],"countIf")}not(){return new H("not",[this],"not").asBoolean()}conditional(e,t){return new H("conditional",[this,e,t],"conditional")}ifError(e){let t=Z(e),n=new H("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},rh=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Function"}},sh=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},ip=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function GS(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(du(n)),t.push(Z(s))}return new H("map",t,"map")}function US(r){return(function(t,n){return new H("array",t.map(s=>Z(s)),n)})(r,"array")}function HS(r){return new fu(Qh(r),"ascending","ascending")}function jS(r){return new fu(Qh(r),"descending","descending")}var fu=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ul(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function sf(r){return r instanceof Vn}var ap=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Qh),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(sf(t.preceding)&&t.preceding._readUserData(e),sf(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=Ul(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return $h(e,t);if(iD(t))return Ul(t);if(sf(t))return t._toProto(e);throw new W("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},op=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new up(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},up=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},ih=class extends Lt{get _name(){return"add_fields"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.fields)]}}_readUserData(e){super._readUserData(e),zr(this.fields,e)}};var ah=class extends Lt{get _name(){return"aggregate"}get _optionsUtil(){return new Nt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.accumulators),Bu(e,this.groups)]}}_readUserData(e){super._readUserData(e),zr(this.groups,e),zr(this.accumulators,e)}},oh=class extends Lt{get _name(){return"distinct"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.groups)]}}_readUserData(e){super._readUserData(e),zr(this.groups,e)}},fi=class extends Lt{get _name(){return"collection"}get _optionsUtil(){return new Nt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=qS(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},pi=class extends Lt{get _name(){return"collection_group"}get _optionsUtil(){return new Nt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var ba=class extends Lt{get _name(){return"database"}get _optionsUtil(){return new Nt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Aa=class extends Lt{get _name(){return"documents"}get _optionsUtil(){return new Nt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new W(U.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new W(U.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var va=class extends Lt{get _name(){return"where"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),zr(this.condition,e)}};var Jr=class extends Lt{get _name(){return"limit"}get _optionsUtil(){return new Nt({})}constructor(e,t){Y(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[$h(e,this.limit)]}}},uh=class extends Lt{get _name(){return"offset"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[$h(e,this.offset)]}}},cp=class extends Lt{get _name(){return"select"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.selections)]}}_readUserData(e){super._readUserData(e),zr(this.selections,e)}},Sa=class extends Lt{get _name(){return"sort"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),zr(this.orderings,e)}};var lp=class r extends Lt{get _name(){return"replace_with"}get _optionsUtil(){return new Nt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ul(r.Si)]}}_readUserData(e){super._readUserData(e),zr(this.map,e)}};lp.Si="full_replace";function qS(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function zr(r,e){return FS(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var yt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return Hu(this)}getPipelineCollectionGroup(){return Vm(this)}getPipelineCollectionId(){return BI(this)}getPipelineDocuments(){return ch(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==oh.name&&s._name!==ah.name||(n="keyless"),s._name===cp.name&&n==="exact"&&(n="augmented"),s._name===ih.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return sr(this)}};function sr(r){let e=r.stages[0];return e instanceof fi||e instanceof pi||e instanceof ba||e instanceof Aa?e._name:"unknown"}function Hu(r){if(sr(r)==="collection")return r.stages[0].gi}function Vm(r){if(sr(r)==="collection_group")return r.stages[0].collectionId}function BI(r){switch(sr(r)){case"collection":return be.fromString(Hu(r)).lastSegment();case"collection_group":return Vm(r);default:return}}function ch(r){if(sr(r)==="documents")return r.stages[0].yi}var R=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",ur)}static newValue(e){return Xt(e)?new r("NULL",ur):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):On(e)?new r("INT",e):kn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Vr(e)?new r("ARRAY",e):pf(e)?new r("VECTOR",e):js(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Yo(r){if(!r.Li())return r.value}function dI(r){return r instanceof $r?r._expr:r}function ge(r){if((r=dI(r))instanceof Kr)return new hp(r);if(r instanceof di)return new Bp(r);if(r instanceof Gs)return new dp(r);if(r instanceof H){if(r.name==="add")return new fp(r);if(r.name==="subtract")return new pp(r);if(r.name==="multiply")return new gp(r);if(r.name==="divide")return new mp(r);if(r.name==="mod")return new Cp(r);if(r.name==="and")return new Ep(r);if(r.name==="equal")return new Np(r);if(r.name==="not_equal")return new Op(r);if(r.name==="less_than")return new kp(r);if(r.name==="less_than_or_equal")return new xp(r);if(r.name==="greater_than")return new Fp(r);if(r.name==="greater_than_or_equal")return new Lp(r);if(r.name==="array_concat")return new Vp(r);if(r.name==="array_reverse")return new Mp(r);if(r.name==="array_contains")return new Gp(r);if(r.name==="array_contains_all")return new Up(r);if(r.name==="array_contains_any")return new Hp(r);if(r.name==="array_length")return new jp(r);if(r.name==="array_element")return new qp(r);if(r.name==="equal_any")return new lh(r);if(r.name==="not_equal_any")return new wp(r);if(r.name==="is_nan")return new Dp(r);if(r.name==="is_not_nan")return new Ip(r);if(r.name==="is_null")return new Tp(r);if(r.name==="is_not_null")return new bp(r);if(r.name==="is_error")return new Ap(r);if(r.name==="exists")return new vp(r);if(r.name==="not")return new Ra(r);if(r.name==="or")return new _p(r);if(r.name==="xor")return new yp(r);if(r.name==="conditional")return new Sp(r);if(r.name==="maximum")return new Rp(r);if(r.name==="minimum")return new Pp(r);if(r.name==="reverse")return new Kp(r);if(r.name==="replace_first")return new $p(r);if(r.name==="replace_all")return new Jp(r);if(r.name==="char_length")return new zp(r);if(r.name==="byte_length")return new Wp(r);if(r.name==="like")return new Qp(r);if(r.name==="regex_contains")return new Yp(r);if(r.name==="regex_match")return new Xp(r);if(r.name==="string_contains")return new Zp(r);if(r.name==="starts_with")return new eg(r);if(r.name==="ends_with")return new tg(r);if(r.name==="to_lower")return new ng(r);if(r.name==="to_upper")return new rg(r);if(r.name==="trim")return new sg(r);if(r.name==="string_concat")return new ig(r);if(r.name==="map_get")return new ag(r);if(r.name==="cosine_distance")return new og(r);if(r.name==="dot_product")return new ug(r);if(r.name==="euclidean_distance")return new cg(r);if(r.name==="vector_length")return new lg(r);if(r.name==="unix_micros_to_timestamp")return new hg(r);if(r.name==="timestamp_to_unix_micros")return new fg(r);if(r.name==="unix_millis_to_timestamp")return new Bg(r);if(r.name==="timestamp_to_unix_millis")return new pg(r);if(r.name==="unix_seconds_to_timestamp")return new dg(r);if(r.name==="timestamp_to_unix_seconds")return new gg(r);if(r.name==="timestamp_add")return new mg(r);if(r.name==="timestamp_subtract")return new Cg(r)}throw new Error(`Unknown Expr : ${r}`)}var hp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===oa)return R.newValue({referenceValue:hu(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return R.newValue({timestampValue:yl(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return R.newValue({timestampValue:yl(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Hh(n)?R.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:yl(i.serializer,pe.fromTimestamp(ua(a)))};if(i.serverTimestampBehavior==="previous"){let o=Vu(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):R.newValue(n):R.Ni()}},Bp=class{constructor(e){this.expr=e}evaluate(e,t){return R.newValue(this.expr._getValue())}},dp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ge(s).evaluate(e,t));return n.some(s=>s.Li())?R.Mi():R.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function It(r){return kn(r)?Number(r.doubleValue):Number(r.integerValue)}function Mn(r){return BigInt(r.integerValue)}var KS=BigInt("0x7fffffffffffffff"),$S=-BigInt("0x8000000000000000"),gi=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length>=2,24778);let n=ge(this.expr.params[0]).evaluate(e,t),s=ge(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=ge(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return R.Mi();if(e.$i()||t.$i())return R.Bi();let n=e.value,s=t.value;if(!kn(n)&&!On(n)||!kn(s)&&!On(s))return R.Mi();if(kn(n)||kn(s)){let i=this.ki(n,s);return i?R.newValue(i):R.Mi()}if(On(n)&&On(s)){let i=this.Qi(n,s);return i===void 0?R.Mi():typeof i=="number"?R.newValue({doubleValue:i}):i<$S||i>KS?R.Mi():R.newValue({integerValue:`${i}`})}return R.Mi()}};function Br(r,e){return nt(r)!==nt(e)?"TYPE_MISMATCH":Ct(r)||Ct(e)?"NOT_EQ":Xt(r)&&Xt(e)?"EQ":Xt(r)||Xt(e)?"NULL":Vr(r)&&Vr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(Br(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ie(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):pf(r)&&pf(e)||js(r)&&js(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(Xs(i)!==Xs(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(Br(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return ln(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var fp=class extends gi{Qi(e,t){return Mn(e)+Mn(t)}ki(e,t){return{doubleValue:It(e)+It(t)}}},pp=class extends gi{constructor(e){super(e),this.expr=e}Qi(e,t){return Mn(e)-Mn(t)}ki(e,t){return{doubleValue:It(e)-It(t)}}},gp=class extends gi{constructor(e){super(e),this.expr=e}Qi(e,t){return Mn(e)*Mn(t)}ki(e,t){return{doubleValue:It(e)*It(t)}}},mp=class extends gi{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Mn(t);if(n!==BigInt(0))return Mn(e)/n}ki(e,t){let n=It(t);return n===0?{doubleValue:ca(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:It(e)/n}}},Cp=class extends gi{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Mn(t);if(n!==BigInt(0))return Mn(e)%n}ki(e,t){let n=It(t);if(n!==0)return{doubleValue:It(e)%n}}},Ep=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return R.newValue(mt);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(Ht)}},Ra=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,9634);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return R.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return R.Bi();default:return R.Mi()}}},_p=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return R.newValue(Ht);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(mt)}},yp=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return R.Mi()}}return s?R.Bi():R.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},lh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,55094);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();for(let a of i.value?.arrayValue?.values??[])switch(Xt(s.value)&&Xt(a)?"EQ":Br(s.value,a)){case"EQ":return R.newValue(Ht);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(44608,{value:s.value,candidate:a})}return n?R.Bi():R.newValue(mt)}},wp=class{constructor(e){this.expr=e}evaluate(e,t){return new Ra(new H("not",[new H("equal_any",this.expr.params)])).evaluate(e,t)}},Dp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,23322);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return R.newValue(mt);case"DOUBLE":return R.newValue({booleanValue:isNaN(It(n.value))});case"NULL":return R.Bi();default:return R.Mi()}}},Ip=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,50406),new Ra(new H("not",[new H("is_nan",this.expr.params)])).evaluate(e,t)}},Tp=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,23123),ge(this.expr.params[0]).evaluate(e,t).type){case"NULL":return R.newValue(Ht);case"UNSET":case"ERROR":return R.Mi();default:return R.newValue(mt)}}},bp=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,23167),new Ra(new H("not",[new H("is_null",this.expr.params)])).evaluate(e,t)}},Ap=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,5228),ge(this.expr.params[0]).evaluate(e,t).type==="ERROR"?R.newValue(Ht):R.newValue(mt)}},vp=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,6877),ge(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return R.Mi();case"UNSET":return R.newValue(mt);default:return R.newValue(Ht)}}},Sp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,11706);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ge(this.expr.params[1]).evaluate(e,t):ge(this.expr.params[2]).evaluate(e,t);case"NULL":return ge(this.expr.params[2]).evaluate(e,t);default:return R.Mi()}}},Rp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ge(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Pt(i.value,s.value)>0?i:s}return s===void 0?R.Bi():s}},Pp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ge(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Pt(i.value,s.value)<0?i:s}return s===void 0?R.Bi():s}},Wr=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return R.Mi()}let s=ge(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return R.Mi()}return this.Wi(n,s)}},Np=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return R.newValue(Ht);if(e.$i()||t.$i()||Ct(e.value)||Ct(t.value)||nt(e.value)!==nt(t.value))return R.newValue(mt);switch(Br(e.value,t.value)){case"EQ":return R.newValue(Ht);case"NOT_EQ":return R.newValue(mt);case"NULL":return R.Bi();default:ie(44615,{left:e,right:t})}}},Op=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(Br(e.value,t.value)){case"EQ":return R.newValue(mt);case"NOT_EQ":case"TYPE_MISMATCH":return R.newValue(Ht);case"NULL":return R.Bi();default:ie(44614,{left:e,right:t})}}},kp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return nt(e.value)!==nt(t.value)||Ct(e.value)||Ct(t.value)?R.newValue(mt):R.newValue({booleanValue:Pt(e.value,t.value)<0})}},xp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return nt(e.value)!==nt(t.value)||Ct(e.value)||Ct(t.value)?R.newValue(mt):Br(e.value,t.value)==="EQ"?R.newValue(Ht):R.newValue({booleanValue:Pt(e.value,t.value)<0})}},Fp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return nt(e.value)!==nt(t.value)||Ct(e.value)||Ct(t.value)?R.newValue(mt):R.newValue({booleanValue:Pt(e.value,t.value)>0})}},Lp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return nt(e.value)!==nt(t.value)||Ct(e.value)||Ct(t.value)?R.newValue(mt):Br(e.value,t.value)==="EQ"?R.newValue(Ht):R.newValue({booleanValue:Pt(e.value,t.value)>0})}},Vp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,216);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return R.newValue({arrayValue:{values:[...s].reverse()}})}default:return R.Mi()}}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===2,52884),new lh(new H("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Up=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,1392);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(Xt(c)&&Xt(h)?"EQ":Br(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(44613,{value:h,search:c})}if(l)break}if(!l)return R.newValue(mt)}return R.newValue(Ht)}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,2680);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(Xt(c)&&Xt(l)?"EQ":Br(c,l)){case"EQ":return R.newValue(Ht);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(60403,{value:c,search:l})}return n?R.Bi():R.newValue(mt)}},jp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,38605);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":return R.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return R.Mi()}}},qp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Kp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1508);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=xe.fromBase64String(s).toUint8Array();return i.reverse(),R.newValue({bytesValue:xe.fromUint8Array(i).toBase64()})}return R.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return R.newValue({stringValue:a.join("")})}default:return R.Mi()}}},$p=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Jp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},zp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,19400);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}default:return R.Mi()}}},Wp=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,8486);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?R.newValue({integerValue:xe.fromBase64String(s).toUint8Array().length}):R.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}case"NULL":return R.Bi();default:return R.Mi()}}},Qr=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}return n?R.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Qp=class extends Qr{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=ll.compile(n);return R.newValue({booleanValue:s.matches(e)})}catch(n){return cn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),R.Mi()}}},Yp=class extends Qr{Gi(e,t){try{let n=ll.compile(t);return R.newValue({booleanValue:n.test(e)})}catch{return cn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),R.Mi()}}},Xp=class extends Qr{Gi(e,t){try{return R.newValue({booleanValue:ll.compile(t).matches(e)})}catch{return cn(`Invalid regex pattern found in regex_match: ${t}, returning error`),R.Mi()}}},Zp=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.includes(t)})}},eg=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.startsWith(t)})}},tg=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.endsWith(t)})}},ng=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,29079);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return R.Bi();default:return R.Mi()}}},rg=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,60487);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return R.Bi();default:return R.Mi()}}},sg=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,28544);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return R.Bi();default:return R.Mi()}}},ig=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ge(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return R.Mi()}return i?R.Bi():R.newValue({stringValue:s})}},ag=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,4483);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return R.Ni();case"MAP":break;default:return R.Mi()}let s=ge(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return R.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?R.Ni():R.newValue(i)}},pu=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=gf(s.value),o=gf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return R.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?R.Mi():R.newValue({doubleValue:c})}},og=class extends pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!cr(n[l])||!cr(s[l]))return;let h=It(n[l]),d=It(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},ug=class extends pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!cr(n[a])||!cr(s[a]))return;i+=It(n[a])*It(s[a])}return i}},cg=class extends pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!cr(n[a])||!cr(s[a]))return;let o=It(n[a]),c=It(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},lg=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,39044);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=gf(n.value);return R.newValue({integerValue:s?.values?.length??0})}case"NULL":return R.Bi();default:return R.Mi()}}},gu=BigInt(-62135596800),mu=BigInt(253402300799),hh=BigInt(1e3),kr=BigInt(1e6),JS=gu*hh,zS=mu*hh+BigInt(999),WS=gu*kr,QS=mu*kr+BigInt(999999);function Mm(r){return r>=WS&&r<=QS}function fI(r){return r>=gu&&r<=mu}function Cu(r,e){let t=BigInt(r);return!(t<gu||t>mu)&&!(e<0||e>=1e9)&&(t!==gu||e===0)&&!(t===mu&&e>999999999)}function pI(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Gm(r){return BigInt(r.seconds)*kr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Eu=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return R.Bi();default:return R.Mi()}}},hg=class extends Eu{toTimestamp(e){if(!Mm(e))return R.Mi();let t=Number(e/kr),n=Number(e%kr*BigInt(1e3)),s=pI(t,n);return t=s.seconds,n=s.nanos,Cu(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},Bg=class extends Eu{toTimestamp(e){if(!(function(a){return a>=JS&&a<=zS})(e))return R.Mi();let t=Number(e/hh),n=Number(e%hh*BigInt(1e6)),s=pI(t,n);return t=s.seconds,n=s.nanos,Cu(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},dg=class extends Eu{toTimestamp(e){if(!fI(e))return R.Mi();let t=Number(e);return R.newValue({timestampValue:{seconds:t,nanos:0}})}},_u=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return R.Bi();default:return R.Mi()}let s=Pm(n.value.timestampValue);return Cu(s.seconds,s.nanoseconds)?this.zi(s):R.Mi()}},fg=class extends _u{zi(e){let t=Gm(e);return Mm(t)?R.newValue({integerValue:`${t.toString()}`}):R.Mi()}},pg=class extends _u{zi(e){let t=Gm(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?R.newValue({integerValue:n.toString()}):R.newValue({integerValue:(n-BigInt(1)).toString()})}},gg=class extends _u{zi(e){let t=BigInt(e.seconds);return fI(t)?R.newValue({integerValue:t.toString()}):R.Mi()}},Bh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(ee){switch(ee){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return R.Mi();break;case"NULL":n=!0;break;default:return R.Mi()}let o=ge(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return R.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return R.Mi()}catch(z){return cn(`Error during timestamp arithmetic: ${z}`),R.Mi()}let h=Pm(s.value.timestampValue);if(!Cu(h.seconds,h.nanoseconds))return R.Mi();let d=Gm(h),p=this.Ji(d,l);if(!Mm(p))return R.Mi();let E=Number(p/kr),g=p%kr,N=Number((g<0?g+kr:g)*BigInt(1e3)),L=g<0?E-1:E;return Cu(L,N)?R.newValue({timestampValue:{seconds:L,nanos:N}}):R.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},mg=class extends Bh{Ji(e,t){return e+t}},Cg=class extends Bh{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yu(r){if((r=dI(r))instanceof Kr)return`fld(${r.fieldName})`;if(r instanceof di)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof it?`ref(${t.path})`:t instanceof en?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof H)return`fn(${r.name},[${r.params.map(yu).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(yu).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function YS(r){if(r instanceof ih)return`${r._name}(${dl(r.fields)})`;if(r instanceof ah){let e=`${r._name}(${dl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${dl(r.groups)})`),e}if(r instanceof oh)return`${r._name}(${dl(r.groups)})`;if(r instanceof fi)return`${r._name}(${r.gi})`;if(r instanceof pi)return`${r._name}(${r.collectionId})`;if(r instanceof ba)return`${r._name}()`;if(r instanceof Aa)return`${r._name}(${r.yi.sort()})`;if(r instanceof va)return`${r._name}(${yu(r.condition)})`;if(r instanceof Jr)return`${r._name}(${r.limit})`;if(r instanceof Sa)return`${r._name}(${(function(t){return t.map(n=>`${yu(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function dl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${yu(t)}`).join(",")}`}function ir(r){return r.stages.map(e=>YS(e)).join("|")}function gI(r,e){return ir(r)===ir(e)}function Ke(r){return r instanceof yt}function gw(r){return Ke(r)?ir(r):Wo(r)}function mI(r){return Ke(r)?ir(r):(function(t){return`${kl(Zt(t))}|lt:${t.limitType}`})(r)}function Yh(r,e){return r instanceof yt&&e instanceof yt?gI(r,e):!(r instanceof yt&&!(e instanceof yt)||!(r instanceof yt)&&e instanceof yt)&&oS(r,e)}function Xh(r){return Zn(r)?ir(r):kl(r)}function Um(r,e){return r instanceof yt&&e instanceof yt?gI(r,e):!(r instanceof yt&&!(e instanceof yt)||!(r instanceof yt)&&e instanceof yt)&&bm(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wu=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&nS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=zo(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=zo(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=xD();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=wD(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(pe.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ye())}isEqual(e){return this.batchId===e.batchId&&aa(this.mutations,e.mutations,(t,n)=>Qy(t,n))&&aa(this.baseMutations,e.baseMutations,(t,n)=>Qy(t,n))}},Eg=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){Y(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return hS})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dh="";function Rt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=mw(e)),e=XS(r.get(t),e);return mw(e)}function XS(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case dh:t+="";break;default:t+=i}}return t}function mw(r){return r+dh+""}function xn(r){let e=r.length;if(Y(e>=2,64408,{path:r}),e===2)return Y(r.charAt(0)===dh&&r.charAt(1)==="",56145,{path:r}),be.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(dh,i);switch((a<0||a>t)&&ie(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:ie(61167,{path:r})}i=a+2}return new be(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ns="remoteDocuments",ju="owner",ji="owner",Du="mutationQueues",ZS="userId",mn="mutations",Cw="batchId",Us="userMutationsIndex",Ew=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wl(r,e){return[r,Rt(e)]}function CI(r,e,t){return[r,Rt(e),t]}var eR={},Pa="documentMutations",fh="remoteDocumentsV14",tR=["prefixPath","collectionGroup","readTime","documentId"],Dl="documentKeyIndex",nR=["prefixPath","collectionGroup","documentId"],EI="collectionGroupIndex",rR=["collectionGroup","readTime","prefixPath","documentId"],Iu="remoteDocumentGlobal",_g="remoteDocumentGlobalKey",Na="targets",_I="queryTargetsIndex",sR=["canonicalId","targetId"],Oa="targetDocuments",iR=["targetId","path"],Hm="documentTargetsIndex",aR=["path","targetId"],ph="targetGlobalKey",zs="targetGlobal",Tu="collectionParents",oR=["collectionId","parent"],ka="clientMetadata",uR="clientId",Zh="bundles",cR="bundleId",eB="namedQueries",lR="name",jm="indexConfiguration",hR="indexId",yg="collectionGroupIndex",BR="collectionGroup",Xo="indexState",dR=["indexId","uid"],yI="sequenceNumberIndex",fR=["uid","sequenceNumber"],Zo="indexEntries",pR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],wI="documentKeyIndex",gR=["indexId","uid","orderedDocumentKey"],tB="documentOverlays",mR=["userId","collectionPath","documentId"],wg="collectionPathOverlayIndex",CR=["userId","collectionPath","largestBatchId"],DI="collectionGroupOverlayIndex",ER=["userId","collectionGroup","largestBatchId"],qm="globals",_R="name",II=[Du,mn,Pa,Ns,Na,ju,zs,Oa,ka,Iu,Tu,Zh,eB],yR=[...II,tB],TI=[Du,mn,Pa,fh,Na,ju,zs,Oa,ka,Iu,Tu,Zh,eB,tB],bI=TI,Km=[...bI,jm,Xo,Zo],wR=Km,AI=[...Km,qm],DR=AI;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vI(r,e,t){let n=r.store(mn),s=r.store(Pa),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,p)=>(o++,p.delete()));i.push(c.next(()=>{Y(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=CI(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return k.waitFor(i).next(()=>l)}function gh(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw ie(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bu=class extends Ql{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function at(r,e){let t=le(r);return jr.Kr(t.Xi,e)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Au=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi=class r{constructor(e,t,n,s,i=pe.min(),a=pe.min(),o=xe.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mh=class{constructor(e){this.es=e}};function IR(r,e){let t;if(e.document)t=_S(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=te.fromSegments(e.noDocument.path),s=Ei(e.noDocument.readTime);t=Dt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return ie(56709);{let n=te.fromSegments(e.unknownDocument.path),s=Ei(e.unknownDocument.version);t=Dt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new Ve(s[0],s[1]);return pe.fromTimestamp(i)})(e.readTime)),t}function _w(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Ch(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:hu(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Ks(i,a.version.toTimestamp()),createTime:Ks(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Ci(e.version)};else{if(!e.isUnknownDocument())return ie(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Ci(e.version)}}return n}function Ch(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Ci(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Ei(r){let e=new Ve(r.seconds,r.nanoseconds);return pe.fromTimestamp(e)}function xs(r,e){let t=(e.baseMutations||[]).map(i=>Vf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>Vf(r.es,i)),s=Ve.fromMillis(e.localWriteTimeMs);return new wu(e.batchId,s,t,n)}function $o(r,e){let t=Ei(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?Ei(e.lastLimboFreeSnapshotVersion):pe.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;Y((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(TR);return new yt(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return Y(o===1,1966,{count:o}),Zt(Ga(VD(a.documents[0])))})(e.query):(function(a){return Zt(HD(a))})(e.query),new mi(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,xe.fromBase64String(e.resumeToken))}function SI(r,e){let t=Ci(e.snapshotVersion),n=Ci(e.lastLimboFreeSnapshotVersion),s;s=Zn(e.target)?jD(r.es,e.target):Am(e.target)?GD(r.es,e.target):UD(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Xh(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function RI(r){let e=HD({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Fl(e,e.limit,"L"):e}function fl(r,e){return new Au(e.largestBatchId,Vf(r.es,e.overlayMutation))}function yw(r,e){let t=e.path.lastSegment();return[r,Rt(e.path.popLast()),t]}function ww(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Ci(n.readTime),documentKey:Rt(n.documentKey.path),largestBatchId:n.largestBatchId}}function TR(r){switch(r.name){case"collection":return new fi(r.args[0].referenceValue,{});case"collection_group":return new pi(r.args[1].stringValue,{});case"database":return new ba({});case"documents":return new Aa(r.args.map(e=>e.referenceValue),{});case"where":return new va(Dg(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Jr(typeof e=="number"?e:Number(e),{})}case"sort":return new Sa(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new fu(Dg(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Dg(r){return r.fieldReferenceValue?new Kr(hr("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new H(t.functionValue.name,t.functionValue.args?.map(Dg)||[])})(r):di._fromProto(r)}var Eh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){Y(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return vr(e).oi({index:Us,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=Zi(e),a=vr(e);return a.add({}).next(o=>{Y(typeof o=="number",49019);let c=new wu(o,t,n,s),l=(function(E,g,N){let L=N.baseMutations.map(ee=>Gl(E.es,ee)),z=N.mutations.map(ee=>Gl(E.es,ee));return{userId:g,batchId:N.batchId,localWriteTimeMs:N.localWriteTime.toMillis(),baseMutations:L,mutations:z}})(this.serializer,this.userId,c),h=[],d=new Oe((p,E)=>Ce(p.canonicalString(),E.canonicalString()));for(let p of s){let E=CI(this.userId,p.key.path,o);d=d.add(p.key.path.popLast()),h.push(a.put(l)),h.push(i.put(E,eR))}return d.forEach(p=>{h.push(this.indexManager.addToCollectionParentIndex(e,p))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),k.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return vr(e).get(t).next(n=>n?(Y(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),xs(this.serializer,n)):null)}rs(e,t){return this.ts[t]?k.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return vr(e).oi({index:Us,range:s},(a,o,c)=>{o.userId===this.userId&&(Y(o.batchId>=n,47524,{ss:n}),i=xs(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=Hs;return vr(e).oi({index:Us,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,Hs],[this.userId,Number.POSITIVE_INFINITY]);return vr(e).ni(Us,t).next(n=>n.map(s=>xs(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=wl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return Zi(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,p=xn(h);if(l===this.userId&&t.path.isEqual(p))return vr(e).get(d).next(E=>{if(!E)throw ie(61480,{_s:a,batchId:d});Y(E.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:E.userId,batchId:d}),i.push(xs(this.serializer,E))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Oe(Ce),s=[];return t.forEach(i=>{let a=wl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=Zi(e).oi({range:o},(l,h,d)=>{let[p,E,g]=l,N=xn(E);p===this.userId&&i.path.isEqual(N)?n=n.add(g):d.done()});s.push(c)}),k.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=wl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Oe(Ce);return Zi(e).oi({range:a},(c,l,h)=>{let[d,p,E]=c,g=xn(p);d===this.userId&&n.isPrefixOf(g)?g.length===s&&(o=o.add(E)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(vr(e).get(i).next(a=>{if(a===null)throw ie(35274,{batchId:i});Y(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(xs(this.serializer,a))}))}),k.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return vI(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),k.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return k.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return Zi(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=xn(i[1]);s.push(c)}else o.done()}).next(()=>{Y(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return PI(e,this.userId,t)}Es(e){return NI(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Hs,lastStreamToken:""})}};function PI(r,e,t){let n=wl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return Zi(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,p]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function vr(r){return at(r,mn)}function Zi(r){return at(r,Pa)}function NI(r){return at(r,Du)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ig=class{getBundleMetadata(e,t){return Dw(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:Ei(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Dw(e).put((function(s){return{bundleId:s.id,createTime:Ci(Ft(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Iw(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:RI(i.bundledQuery),readTime:Ei(i.readTime)}})(n)})}saveNamedQuery(e,t){return Iw(e).put((function(s){return{name:s.name,readTime:Ci(Ft(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Dw(r){return at(r,Zh)}function Iw(r){return at(r,eB)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _h=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return qi(e).get(yw(this.userId,t)).next(n=>n?fl(this.serializer,n):null)}getOverlays(e,t){let n=on();return k.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=on();return qi(e).oi((s,i)=>{let a=fl(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new Au(t,a);s.push(this.hs(e,o))}),k.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(Rt(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(qi(e).si(wg,o))}),k.waitFor(i)}getOverlaysForCollection(e,t,n){let s=on(),i=Rt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return qi(e).ni(wg,a).next(o=>{for(let c of o){let l=fl(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=on(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return qi(e).oi({index:DI,range:o},(c,l,h)=>{let d=fl(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return qi(e).put((function(s,i,a){let[o,c,l]=yw(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:Gl(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function qi(r){return at(r,tB)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tg=class{Ts(e){return at(e,qm)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?xe.fromUint8Array(n):xe.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var er=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ge(e.integerValue));else if("doubleValue"in e){let n=Ge(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(Cn(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=Gu(e);if(n===fe.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===fe.ge)this.Ss(e.mapValue,t);else if(n===fe.me)this.As(t,999);else if(n===fe.fe)this.As(t,7);else if(n===fe.de){let s=e.mapValue?.fields,i=s?.[Ba],a=i?.bytesValue,o=Cn(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(xe.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===fe.Pe)this.vs(e.mapValue,t);else if(n===fe.Ve)this.Ds(e.mapValue,t);else if(n===fe.Ie)this.Cs(e.mapValue,t);else if(n===fe.Re)this.Fs(e.mapValue,t);else if(n===fe.Ae){let s=parseFloat(e.mapValue.fields[or].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ie(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),ca(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ge(e.fields[ss].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=ar(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=Zs,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ge(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);te.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[tr].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[ei]?.stringValue||"";t.ys(Cn(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Ba]?.bytesValue||"";t.ys(Cn(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Nn]?.mapValue?.fields||{};s&&(t.Ls(s[la]?.stringValue||""),t.Ls(s[ha]?.stringValue||"")),this.gs(t)}};er.$s=new er;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ki=255;function bR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function Tw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=bR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var bg=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=Tw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=Tw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(Ki),this.Xs(255)}e_(){this.t_(Ki),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===Ki?(this.Xs(Ki),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===Ki?(this.t_(Ki),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Ag=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},vg=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},Fs=class{constructor(){this.r_=new bg,this.ascending=new Ag(this.r_),this.descending=new vg(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ls=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Il(this.o_),directionalValue:Il(this.a_),orderedDocumentKey:Il(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function Sr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=bw(r.o_,e.o_),t!==0?t:(t=bw(r.a_,e.a_),t!==0?t:te.comparator(r.__,e.__)))}function bw(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Il(r){return VB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function Aw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var yh=class{constructor(e){this.E_=new Oe((t,n)=>tt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(Y(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=Af(e);if(t!==void 0&&!this.R_(t))return!1;let n=Ps(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Oe(tt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new qs(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new qs(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new qs(n.field,n.dir==="asc"?0:1)));return new oi(oi.UNKNOWN_ID,this.collectionId,t,Ca.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(r){if(Y(r instanceof Te||r instanceof Pe,20012),r instanceof Te){if(r instanceof Ol){let t=r.value.arrayValue?.values?.map(n=>Te.create(r.field,"==",n))||[];return Pe.create(t,"or")}return r}let e=r.filters.map(t=>OI(t));return Pe.create(e,r.op)}function AR(r){if(r.getFilters().length===0)return[];let e=Pg(OI(r));return Y(kI(e),7391),Sg(e)||Rg(e)?[e]:e.getFilters()}function Sg(r){return r instanceof Te}function Rg(r){return r instanceof Pe&&Im(r)}function kI(r){return Sg(r)||Rg(r)||(function(t){if(t instanceof Pe&&Ef(t)){for(let n of t.getFilters())if(!Sg(n)&&!Rg(n))return!1;return!0}return!1})(r)}function Pg(r){if(Y(r instanceof Te||r instanceof Pe,34018),r instanceof Te)return r;if(r.filters.length===1)return Pg(r.filters[0]);let e=r.filters.map(n=>Pg(n)),t=Pe.create(e,r.op);return t=wh(t),kI(t)?t:(Y(t instanceof Pe,64498),Y(ga(t),40251),Y(t.filters.length>1,57927),t.filters.reduce((n,s)=>$m(n,s)))}function $m(r,e){let t;return Y(r instanceof Te||r instanceof Pe,38388),Y(e instanceof Te||e instanceof Pe,25473),t=r instanceof Te?e instanceof Te?(function(s,i){return Pe.create([s,i],"and")})(r,e):vw(r,e):e instanceof Te?vw(e,r):(function(s,i){if(Y(s.filters.length>0&&i.filters.length>0,48005),ga(s)&&ga(i))return bD(s,i.getFilters());let a=Ef(s)?s:i,o=Ef(s)?i:s,c=a.filters.map(l=>$m(l,o));return Pe.create(c,"or")})(r,e),wh(t)}function vw(r,e){if(ga(e))return bD(e,r.getFilters());{let t=e.filters.map(n=>$m(r,n));return Pe.create(t,"or")}}function wh(r){if(Y(r instanceof Te||r instanceof Pe,11850),r instanceof Te)return r;let e=r.getFilters();if(e.length===1)return wh(e[0]);if(ID(r))return r;let t=e.map(s=>wh(s)),n=[];return t.forEach(s=>{s instanceof Te?n.push(s):s instanceof Pe&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Pe.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ng=class{constructor(){this.f_=new vu}addToCollectionParentIndex(e,t){return this.f_.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(Bn.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(Bn.min())}updateCollectionGroup(e,t,n){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}},vu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Oe(be.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Oe(be.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sw="IndexedDbIndexManager",pl=new Uint8Array(0),Og=class{constructor(e,t){this.databaseId=t,this.m_=new vu,this.p_=new _n(n=>kl(n),(n,s)=>bm(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:Rt(s)};return Rw(e).put(i)}return k.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[zw(t),""],!1,!0);return Rw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(xn(a.parent))}return n})}addFieldIndex(e,t){let n=Ho(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=Ji(e);return i.next(o=>{a.put(ww(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=Ho(e),s=Ji(e),i=$i(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=Ho(e),n=$i(e),s=Ji(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return k.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new yh(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=$i(e),s=!0,i=new Map;return k.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=ye(),o=[];return k.forEach(i,(c,l)=>{$(Sw,`Using index ${(function(Q){return`id=${Q.indexId}|cg=${Q.collectionGroup}|f=${Q.fields.map(Be=>`${Be.fieldPath}:${Be.kind}`).join(",")}`})(c)} to execute ${kl(t)}`);let h=(function(Q,Be){let Ee=Af(Be);if(Ee===void 0)return null;for(let de of xl(Q,Ee.fieldPath))switch(de.op){case"array-contains-any":return de.value.arrayValue.values||[];case"array-contains":return[de.value]}return null})(l,c),d=(function(Q,Be){let Ee=new Map;for(let de of Ps(Be))for(let b of xl(Q,de.fieldPath))switch(b.op){case"==":case"in":Ee.set(de.fieldPath.canonicalString(),b.value);break;case"not-in":case"!=":return Ee.set(de.fieldPath.canonicalString(),b.value),Array.from(Ee.values())}return null})(l,c),p=(function(Q,Be){let Ee=[],de=!0;for(let b of Ps(Be)){let y=b.kind===0?tw(Q,b.fieldPath,Q.startAt):nw(Q,b.fieldPath,Q.startAt);Ee.push(y.value),de&&(de=y.inclusive)}return new lr(Ee,de)})(l,c),E=(function(Q,Be){let Ee=[],de=!0;for(let b of Ps(Be)){let y=b.kind===0?nw(Q,b.fieldPath,Q.endAt):tw(Q,b.fieldPath,Q.endAt);Ee.push(y.value),de&&(de=y.inclusive)}return new lr(Ee,de)})(l,c),g=this.w_(c,l,p),N=this.w_(c,l,E),L=this.b_(c,l,d),z=this.S_(c.indexId,h,g,p.inclusive,N,E.inclusive,L);return k.forEach(z,ee=>n.ii(ee,t.limit).next(Q=>{Q.forEach(Be=>{let Ee=te.fromSegments(Be.documentKey);a.has(Ee)||(a=a.add(Ee),o.push(Ee))})}))}).next(()=>o)}return k.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=AR(Pe.create(e.filters,"and")).map(n=>Sf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let p=t?this.x_(t[d/l]):pl,E=this.v_(e,p,n[d%l],s),g=this.D_(e,p,i[d%l],a),N=o.map(L=>this.v_(e,p,L,!0));h.push(...this.createRange(E,g,N))}return h}v_(e,t,n,s){let i=new Ls(e,te.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new Ls(e,te.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new yh(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return k.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Oe(tt.comparator),h=!1;for(let d of c.filters)for(let p of d.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?h=!0:l=l.add(p.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new Fs;for(let s of Ps(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);er.$s.Ps(i,a)}return n.n_()}x_(e){let t=new Fs;return er.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new Fs;return er.$s.Ps(ti(this.databaseId,t),n.i_((function(i){let a=Ps(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new Fs);let i=0;for(let a of Ps(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&Vr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);er.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new Fs;c.seed(o.n_()),er.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof Te&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=Ho(e),s=Ji(e);return(t?n.ni(yg,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return k.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let p=d?new Ca(d.sequenceNumber,new Bn(Ei(d.readTime),new te(xn(d.documentKey)),d.largestBatchId)):Ca.empty(),E=h.fields.map(([g,N])=>new qs(tt.fromServerFormat(g),N));return new oi(h.indexId,h.collectionGroup,E,p)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:Ce(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=Ho(e),i=Ji(e);return this.B_(e).next(a=>s.ni(yg,IDBKeyRange.bound(t,t)).next(o=>k.forEach(o,c=>i.put(ww(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return k.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?k.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),k.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?k.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return $i(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return $i(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=$i(e),i=new Oe(Sr);return s.oi({index:wI,range:IDBKeyRange.only([n.indexId,this.uid,Il(this.F_(n,t))])},(a,o)=>{i=i.add(new Ls(n.indexId,t,Aw(o.arrayValue),Aw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Oe(Sr),s=this.C_(t,e);if(s==null)return n;let i=Af(t);if(i!=null){let a=e.data.field(i.fieldPath);if(Vr(a))for(let o of a.arrayValue.values||[])n=n.add(new Ls(t.indexId,e.key,this.x_(o),s))}else n=n.add(new Ls(t.indexId,e.key,pl,s));return n}k_(e,t,n,s,i){$(Sw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,p){let E=c.getIterator(),g=l.getIterator(),N=Hi(E),L=Hi(g);for(;N||L;){let z=!1,ee=!1;if(N&&L){let Q=h(N,L);Q<0?ee=!0:Q>0&&(z=!0)}else N!=null?ee=!0:z=!0;z?(d(L),L=Hi(g)):ee?(p(N),N=Hi(E)):(N=Hi(E),L=Hi(g))}})(s,i,Sr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),k.waitFor(a)}B_(e){let t=1;return Ji(e).oi({index:yI,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>Sr(a,o)).filter((a,o,c)=>!o||Sr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=Sr(a,e),c=Sr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,pl,te.empty()),c=s[a+1].l_(this.uid,pl,te.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return Sr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Pw)}getMinOffset(e,t){return k.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||ie(44426))).next(Pw)}};function Rw(r){return at(r,Tu)}function $i(r){return at(r,Zo)}function Ho(r){return at(r,jm)}function Ji(r){return at(r,Xo)}function Pw(r){Y(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;Tm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Bn(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new Yr(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>pe.fromTimestamp(new Ve(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>zi(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(Y(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return zi(e).oi((a,o)=>{let c=$o(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>k.waitFor(i)).next(()=>s)}forEachTarget(e,t){return zi(e).oi((n,s)=>{let i=$o(this.serializer,s);t(i)})}z_(e){return Nw(e).get(ph).next(t=>(Y(t!==null,2888),t))}H_(e,t){return Nw(e).put(ph,t)}J_(e,t){return zi(e).put(SI(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=Xh(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return zi(e).oi({range:s,index:_I},(a,o,c)=>{let l=$o(this.serializer,o);Um(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=Nr(e);return t.forEach(a=>{let o=Rt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),k.waitFor(s)}removeMatchingKeys(e,t,n){let s=Nr(e);return k.forEach(t,i=>{let a=Rt(i.path);return k.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=Nr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=Nr(e),i=ye();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=xn(a[1]),h=new te(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=Rt(t.path),s=IDBKeyRange.bound([n],[zw(n)],!1,!0),i=0;return Nr(e).oi({index:Hm,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return zi(e).get(t).next(n=>n?$o(this.serializer,n):null)}};function zi(r){return at(r,Na)}function Nw(r){return at(r,zs)}function Nr(r){return at(r,Oa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xg=class{constructor(e,t){this.db=e,this.garbageCollector=eI(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return gl(e,n)}removeReference(e,t,n){return gl(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return gl(e,t)}eo(e,t){return(function(s,i){let a=!1;return NI(s).ai(o=>PI(s,o,i).next(c=>(c&&(a=!0),k.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,pe.min()),Nr(e).delete((function(d){return[0,Rt(d.path)]})(a))))});s.push(c)}}).next(()=>k.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return gl(e,t)}X_(e,t){let n=Nr(e),s,i=St.Lr;return n.oi({index:Hm},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==St.Lr&&t(new te(xn(s)),i),i=l,s=c):i=St.Lr}).next(()=>{i!==St.Lr&&t(new te(xn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function gl(r,e){return Nr(r).put((function(n,s){return{targetId:0,path:Rt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function xI(r,e){let t=e;for(let n of r.stages)t=vR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function nB(r,e){return xI(r,[e]).length>0}function FI(r,e){return Ke(r)?nB(r,e):zh(r,e)}function vR(r,e,t){if(e instanceof fi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof va)return(function(s,i,a){return a.filter(o=>{let c=Yo(ge(i.condition).evaluate(s,o));return c!==void 0&&ln(c,Ht)})})(r,e,t);if(e instanceof pi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof ba)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Aa)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Jr)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof Sa)return(function(s,i,a){let o=i.orderings.map(c=>({no:ge(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let p=Yo(h.evaluate(s,c)),E=Yo(h.evaluate(s,l)),g=Pt(p??ur,E??ur);if(g!==0)return d==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Fg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof Sa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=Yo(ge(s.expr).evaluate({serializer:r.serializer},t)),a=Yo(ge(s.expr).evaluate({serializer:r.serializer},n)),o=Pt(i||ur,a||ur);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function af(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Jr)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dh=class{constructor(){this.changes=new _n(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Dt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?k.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lg=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Rr(e).put(n)}removeEntry(e,t,n){return Rr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],Ch(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=Dt.newInvalidDocument(t);return Rr(e).oi({index:Dl,range:IDBKeyRange.only(jo(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:Dt.newInvalidDocument(t)};return Rr(e).oi({index:Dl,range:IDBKeyRange.only(jo(t))},(s,i)=>{n={document:this.io(t,i),size:gh(i)}}).next(()=>n)}getEntries(e,t){let n=st();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=st();return Rr(e).oi((n,s)=>{let i=this.io(te.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=st(),s=new Ue(te.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,gh(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return k.resolve();let s=new Oe(xw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(jo(s.first()),jo(s.last())),a=s.getIterator(),o=a.getNext();return Rr(e).oi({index:Dl,range:i},(c,l,h)=>{let d=te.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&xw(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(jo(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=Ke(t)?be.fromString(Hu(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),Ch(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Rr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=st();for(let d of l){let p=this.io(te.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);p.isFoundDocument()&&(FI(t,p)||s.has(p.key))&&(h=h.insert(p.key,p))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=st(),a=kw(t,n),o=kw(t,Bn.max());return Rr(e).oi({index:EI,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(te.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new Vg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Ow(e).get(_g).next(t=>(Y(!!t,20021),t))}ro(e,t){return Ow(e).put(_g,t)}io(e,t){if(t){let n=IR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(pe.min())))return n}return Dt.newInvalidDocument(e)}};function LI(r){return new Lg(r)}var Vg=class extends Dh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new _n(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Oe((i,a)=>Ce(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=_w(this.uo.serializer,a);s=s.add(i.path.popLast());let l=gh(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=_w(this.uo.serializer,a.convertToNoDocument(pe.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),k.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Ow(r){return at(r,Iu)}function Rr(r){return at(r,fh)}function jo(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function kw(r,e){let t=e.documentKey.path.toArray();return[r,Ch(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function xw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=Ce(t[i],n[i]),s)return s;return s=Ce(t.length,n.length),s||(s=Ce(t[t.length-2],n[n.length-2]),s||Ce(t[t.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mg=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ih=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&zo(n.mutation,s,Yt.empty(),Ve.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ye()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ye()){let s=on();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Os();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=on();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ye()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=st(),a=Qo(),o=(function(){return Qo()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof En)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),zo(h.mutation,l,h.mutation.getFieldMask(),Ve.now())):a.set(l.key,Yt.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new Mg(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=Qo(),s=new Ue((a,o)=>a-o),i=ye();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||Yt.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||ye()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=xD();h.forEach(p=>{if(!i.has(p)){let E=wD(t.get(p),n.get(p));E!==null&&d.set(p,E),i=i.add(p)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return k.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Ke(t)?this.getDocumentsMatchingPipeline(e,t,n,s):iS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):vm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):k.resolve(on()),o=ma,c=i;return a.next(l=>k.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?k.resolve():this.remoteDocumentCache.getEntry(e,h).next(p=>{c=c.insert(h,p)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,ye())).next(h=>({batchId:o,changes:kD(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new te(t)).next(n=>{let s=Os();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Os();return this.indexManager.getCollectionParents(e,i).next(o=>k.forEach(o,c=>{let l=(function(d,p){return new ui(p,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>zh(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(sr(t)==="collection_group"){let i=Vm(t),a=Os();return this.indexManager.getCollectionParents(e,i).next(o=>k.forEach(o,c=>{let l=(function(d,p){let E=d.stages.map(g=>g instanceof pi?new fi(p.canonicalString(),{}):g);return new yt(d.serializer,E)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,sr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=ye();for(let c of ch(t))o=o.add(te.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new W("invalid-argument",`Invalid pipeline source to execute offline: ${ir(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>nB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,Dt.newInvalidDocument(o)))});let s=Os();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&zo(o.mutation,a,Yt.empty(),Ve.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(sr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,be.fromString(Hu(t)),n);case"collection_group":throw new W("invalid-argument",`Unexpected collection group pipeline: ${ir(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,ch(t).map(s=>te.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new W("invalid-argument",`Failed to get overlays for pipeline: ${ir(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gg=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return k.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Ft(s.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:RI(s.bundledQuery),readTime:Ft(s.readTime)}})(t)),k.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ug=class{constructor(){this.overlays=new Ue(te.comparator),this.ho=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){let n=on();return k.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=on();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),k.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),k.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),k.resolve()}getOverlaysForCollection(e,t,n){let s=on(),i=t.length+1,a=new te(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return k.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new Ue((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=on(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=on(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return k.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Au(t,n));let i=this.ho.get(t);i===void 0&&(i=ye(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hg=class{constructor(){this.sessionToken=xe.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Su=class{constructor(){this.To=new Oe(et.Po),this.Io=new Oe(et.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new et(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new et(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new te(new be([])),n=new et(t,e),s=new et(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new te(new be([])),n=new et(t,e),s=new et(t,e+1),i=ye();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new et(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},et=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return te.comparator(e.key,t.key)||Ce(e.wo,t.wo)}static Ro(e,t){return Ce(e.wo,t.wo)||te.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jg=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Oe(et.Po)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new wu(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new et(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return k.resolve(a)}lookupMutationBatch(e,t){return k.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?Hs:this.ss-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new et(t,0),s=new et(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Oe(Ce);return t.forEach(s=>{let i=new et(s,0),a=new et(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),k.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;te.isDocumentKey(i)||(i=i.child(""));let a=new et(new te(i),0),o=new Oe(Ce);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),k.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Y(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return k.forEach(t.mutations,s=>{let i=new et(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new et(t,0),s=this.bo.firstAfterOrEqual(n);return k.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qg=class{constructor(e){this.Co=e,this.docs=(function(){return new Ue(te.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return k.resolve(n?n.document.mutableCopy():Dt.newInvalidDocument(t))}getEntries(e,t){let n=st();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Dt.newInvalidDocument(s))}),k.resolve(n)}getAllEntries(e){let t=st();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),k.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Ke(t)?(i=be.fromString(Hu(t)),a=h=>nB(t,h)):(i=t.path,a=h=>zh(t,h));let o=st(),c=new te(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||Tm(RD(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return k.resolve(o)}getAllFromCollectionGroup(e,t,n,s){ie(9500)}Fo(e,t){return k.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Kg(this)}getSize(e){return k.resolve(this.size)}},Kg=class extends Dh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),k.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $g=class{constructor(e){this.persistence=e,this.Oo=new _n(t=>Xh(t),Um),this.lastRemoteSnapshotVersion=pe.min(),this.highestTargetId=0,this.Mo=0,this.No=new Su,this.targetCount=0,this.Bo=Yr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),k.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Yr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.J_(t),k.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),k.waitFor(i).next(()=>s)}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return k.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),k.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),k.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return k.resolve(n)}containsKey(e,t){return k.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ru=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new St(0),this.Uo=!1,this.Uo=!0,this.ko=new Hg,this.referenceDelegate=e(this),this.Qo=new $g(this),this.indexManager=new Ng,this.remoteDocumentCache=(function(s){return new qg(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new mh(t),this.Ko=new Gg(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Ug,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new jg(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){$("MemoryPersistence","Starting transaction:",e);let s=new Jg(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return k.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},Jg=class extends Ql{constructor(e){super(),this.currentSequenceNumber=e}},Th=class r{constructor(e){this.persistence=e,this.zo=new Su,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ie(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),k.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),k.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.Yo,n=>{let s=te.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,pe.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return k.or([()=>k.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},bh=class r{constructor(e,t){this.persistence=e,this.Xo=new _n(n=>Rt(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=eI(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return k.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return k.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?k.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,pe.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),k.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),k.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),k.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),k.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Rl(e.data.value)),t}eo(e,t,n){return k.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return k.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zg=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new Yl("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(ju)})(e),(function(c){c.createObjectStore(Du,{keyPath:ZS}),c.createObjectStore(mn,{keyPath:Cw,autoIncrement:!0}).createIndex(Us,Ew,{unique:!0}),c.createObjectStore(Pa)})(e),Fw(e),(function(c){c.createObjectStore(Ns)})(e));let a=k.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(Oa),c.deleteObjectStore(Na),c.deleteObjectStore(zs)})(e),Fw(e)),a=a.next(()=>(function(c){let l=c.store(zs),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:pe.min().toTimestamp(),targetCount:0};return l.put(ph,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(mn).ni().next(d=>{c.deleteObjectStore(mn),c.createObjectStore(mn,{keyPath:Cw,autoIncrement:!0}).createIndex(Us,Ew,{unique:!0});let p=l.store(mn),E=d.map(g=>p.put(g));return k.waitFor(E)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(ka,{keyPath:uR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(Iu)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(Zh,{keyPath:cR})})(e),(function(c){c.createObjectStore(eB,{keyPath:lR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(tB,{keyPath:mR});l.createIndex(wg,CR,{unique:!1}),l.createIndex(DI,ER,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(fh,{keyPath:tR});l.createIndex(Dl,nR),l.createIndex(EI,rR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(Ns))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(jm,{keyPath:hR,autoIncrement:!0}).createIndex(yg,BR,{unique:!1}),c.createObjectStore(Xo,{keyPath:dR}).createIndex(yI,fR,{unique:!1}),c.createObjectStore(Zo,{keyPath:pR}).createIndex(wI,gR,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(Xo).clear()}).next(()=>{t.objectStore(Zo).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(qm,{keyPath:_R})})(e)})),n<18&&s>=18&&VB()&&(a=a.next(()=>{t.objectStore(Xo).clear()}).next(()=>{t.objectStore(Zo).clear()})),a}ta(e){let t=0;return e.store(Ns).oi((n,s)=>{t+=gh(s)}).next(()=>{let n={byteSize:t};return e.store(Iu).put(_g,n)})}ea(e){let t=e.store(Du),n=e.store(mn);return t.ni().next(s=>k.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,Hs],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(Us,a).next(o=>k.forEach(o,c=>{Y(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=xs(this.serializer,c);return vI(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(Oa),n=e.store(Ns);return e.store(zs).get(ph).next(s=>{let i=[];return n.oi((a,o)=>{let c=new be(a),l=(function(d){return[0,Rt(d)]})(c);i.push(t.get(l).next(h=>h?k.resolve():(d=>t.put({targetId:0,path:Rt(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>k.waitFor(i))})}ra(e,t){e.createObjectStore(Tu,{keyPath:oR});let n=t.store(Tu),s=new vu,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Rt(c)})}};return t.store(Ns).oi({_i:!0},(a,o)=>{let c=new be(a);return i(c.popLast())}).next(()=>t.store(Pa).oi({_i:!0},([a,o,c],l)=>{let h=xn(o);return i(h.popLast())}))}ia(e){let t=e.store(Na);return t.oi((n,s)=>{let i=$o(this.serializer,s),a=SI(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(Ns),s=[];return n.oi((i,a)=>{let o=t.store(fh),c=(function(d){return d.document?new te(be.fromString(d.document.name).popFirst(5)):d.noDocument?te.fromSegments(d.noDocument.path):d.unknownDocument?te.fromSegments(d.unknownDocument.path):ie(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>k.waitFor(s))}_a(e,t){let n=t.store(mn),s=LI(this.serializer),i=new Ru(Th.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??ye();xs(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),k.forEach(o,(c,l)=>{let h=new gt(l),d=_h.ns(this.serializer,h),p=i.getIndexManager(h),E=Eh.ns(h,this.serializer,p,i.referenceDelegate);return new Ih(s,E,d,p).recalculateAndSaveOverlaysForDocumentKeys(new bu(t,St.Lr),c).next()})})}};function Fw(r){r.createObjectStore(Oa,{keyPath:iR}).createIndex(Hm,aR,{unique:!0}),r.createObjectStore(Na,{keyPath:"targetId"}).createIndex(_I,sR,{unique:!0}),r.createObjectStore(zs)}var Pr="IndexedDbPersistence",of=18e5,uf=5e3,cf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",VI="main",Wg=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=p=>Promise.resolve(),!r.En())throw new W(U.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new xg(this,s),this.Pa=t+VI,this.serializer=new mh(c),this.Ia=new jr(this.Pa,this.ua,new zg(this.serializer)),this.ko=new Tg,this.Qo=new kg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=LI(this.serializer),this.Ko=new Ig,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Qe(Pr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new W(U.FAILED_PRECONDITION,cf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new St(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>ml(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(as(e))return $(Pr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return $(Pr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return qo(e).get(ji).next(t=>k.resolve(this.ba(t)))}Sa(e){return ml(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,of)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=at(t,ka);return n.ni().next(s=>{let i=this.Da(s,of),a=s.filter(o=>i.indexOf(o)===-1);return k.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?k.resolve(!0):qo(e).get(ji).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new W(U.FAILED_PRECONDITION,cf);return!1}}return!(!this.networkEnabled||!this.inForeground)||ml(e).ni().next(n=>this.Da(n,uf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&$(Pr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[ju,ka],e=>{let t=new bu(e,St.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>ml(e).ni().next(t=>this.Da(t,of).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return Eh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Og(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return _h.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){$(Pr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?DR:c===17?AI:c===16?wR:c===15?Km:c===14?bI:c===13?TI:c===12?yR:c===11?II:void ie(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new bu(o,this.$o?this.$o.next():St.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Qe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new W(U.FAILED_PRECONDITION,YD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return qo(e).get(ji).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new W(U.FAILED_PRECONDITION,cf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return qo(e).put(ji,t)}static En(){return jr.En()}ya(e){let t=qo(e);return t.get(ji).next(n=>this.ba(n)?($(Pr,"Releasing primary lease."),t.delete(ji)):k.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Qe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;LB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return $(Pr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Qe(Pr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Qe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function qo(r){return at(r,ju)}function ml(r){return at(r,ka)}function Jm(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qg=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=ye(),s=ye();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SR(r,e){return te.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yg=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ah=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return LB()?8:XD(ze())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new Yg;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Ke(t)?k.resolve():n.documentReadCount<this.Wa?(Wi()<=Ie.DEBUG&&$("QueryEngine","SDK will not create cache indexes for query:",Wo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),k.resolve()):(Wi()<=Ie.DEBUG&&$("QueryEngine","Query:",Wo(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(Wi()<=Ie.DEBUG&&$("QueryEngine","The SDK decides to create cache indexes for query:",Wo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Zt(t))):k.resolve())}za(e,t){if(Ke(t))return k.resolve(null);let n=t;if(rw(n))return k.resolve(null);let s=Zt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Fl(n,null,"F"),s=Zt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=ye(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,Fl(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(Ke(t)?(function(a){for(let o of a.stages){if(o instanceof Jr||o instanceof uh)return!1;if(o instanceof va){if(o.condition instanceof rh&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Kr&&o.condition._expr.params[0].fieldName===oa)continue;return!1}}return!0})(t):rw(t))||s.isEqual(pe.min())?k.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?k.resolve(null):(Wi()<=Ie.DEBUG&&$("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),gw(t)),this.eu(e,a,t,SD(s,ma)).next(o=>o))})}Za(e,t){let n,s;return Ke(e)?(n=new Oe(SR),s=i=>nB(e,i)):(n=new Oe(Sm(e)),s=i=>zh(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Ke(e))return(function(o){return o.stages.some(c=>c instanceof Jr||c instanceof uh)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return Wi()<=Ie.DEBUG&&$("QueryEngine","Using full collection scan to execute query:",gw(t)),this.ja.getDocumentsMatchingQuery(e,t,Bn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zm="LocalStore",RR=3e8,Xg=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Ue(Ce),this.ru=new _n(i=>Xh(i),Um),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ih(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function MI(r,e,t,n){return new Xg(r,e,t,n)}async function GI(r,e){let t=le(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=ye();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function PR(r,e){let t=le(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,p=d.keys(),E=k.resolve();return p.forEach(g=>{E=E.next(()=>h.getEntry(c,g)).next(N=>{let L=l.docVersions.get(g);Y(L!==null,48541),N.version.compareTo(L)<0&&(d.applyToRemoteDocument(N,l),N.isValidDocument()&&(N.setReadTime(l.commitVersion),h.addEntry(N)))})}),E.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=ye();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function UI(r){let e=le(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function NR(r,e){let t=le(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let p=s.get(d);if(!p)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let E=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?E=E.withResumeToken(xe.EMPTY_BYTE_STRING,pe.min()).withLastLimboFreeSnapshotVersion(pe.min()):h.resumeToken.approximateByteSize()>0&&(E=E.withResumeToken(h.resumeToken,n)),s=s.insert(d,E),(function(N,L,z){return N.resumeToken.approximateByteSize()===0||L.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=RR?!0:z.addedDocuments.size+z.modifiedDocuments.size+z.removedDocuments.size>0})(p,E,h)&&o.push(t.Qo.updateTargetData(i,E))});let c=st(),l=ye();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(OR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(pe.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return k.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function OR(r,e,t){let n=ye(),s=ye();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=st();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(pe.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):$(zm,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function kR(r,e){let t=le(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Hs),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function vh(r,e){let t=le(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,k.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new mi(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function xa(r,e,t){let n=le(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!as(a))throw a;$(zm,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function Zg(r,e,t){let n=le(r),s=pe.min(),i=ye();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=le(c),p=d.ru.get(h);return p!==void 0?k.resolve(d.nu.get(p)):d.Qo.getTargetData(l,h)})(n,a,Ke(e)?e:Zt(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:pe.min(),t?i:ye())).next(o=>(jI(n,o),{documents:o,cu:i})))}function HI(r,e){let t=le(r),n=le(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function em(r,e){let t=le(r),n=t.iu.get(e)||pe.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,SD(n,ma),Number.MAX_SAFE_INTEGER)).then(s=>(jI(t,s),s))}function jI(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||pe.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Qe(t),this.Au=!1):$("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gn="RemoteStore",nm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Yr(1e3),this.xu=new Yr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{wi(this)&&($(Gn,"Restarting streams for network reachability change."),await(async function(c){let l=le(c);l.vu.add(4),await qu(l),l.Fu.set("Unknown"),l.vu.delete(4),await rB(l)})(this))})}),this.Fu=new tm(n,s)}};async function rB(r){if(wi(r))for(let e of r.Du)await e(!0)}async function qu(r){for(let e of r.Du)await e(!1)}function rm(r,e){return r.wu.get(e)||void 0}function sB(r,e){let t=le(r),n=rm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=rm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(p,E){return E%2!=0?p.xu.next():p.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);$(Gn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new mi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),Ym(t)?Qm(t):Ha(t).cr()&&Wm(t,i)}function Fa(r,e){let t=le(r),n=Ha(t),s=rm(t,e);$(Gn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&qI(t,s),t.yu.size===0&&(n.cr()?n.hr():wi(t)&&t.Fu.set("Unknown"))}function Wm(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(pe.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void $(Gn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}Ha(r).wr(e)}function qI(r,e){r.Ou.st(e),Ha(r).br(e)}function Qm(r){r.Ou=new Nf({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):ye()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),Ha(r).start(),r.Fu.Vu()}function Ym(r){return wi(r)&&!Ha(r).ur()&&r.yu.size>0}function wi(r){return le(r).vu.size===0}function KI(r){r.Ou=void 0}async function xR(r){r.Fu.set("Online")}async function FR(r){r.yu.forEach((e,t)=>{Wm(r,e)})}async function LR(r,e){KI(r),Ym(r)?(r.Fu.mu(e),Qm(r)):r.Fu.set("Unknown")}async function VR(r,e,t){if(r.Fu.set("Online"),e instanceof Vl&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){$(Gn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Sh(r,n)}else if(e instanceof sa?r.Ou.It(e):e instanceof Ll?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(pe.min()))try{let n=await UI(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(xe.EMPTY_BYTE_STRING,d.snapshotVersion)),qI(i,l);let p=new mi(d.target,l,h,d.sequenceNumber);Wm(i,p)});let c=(function(h,d){let p=new Map;d.targetChanges.forEach((g,N)=>{let L=h.bu.get(N);L!==void 0&&p.set(L,g)});let E=new Ue(Ce);return d.targetMismatches.forEach((g,N)=>{let L=h.bu.get(g);L!==void 0&&(E=E.insert(L,N))}),new Ea(d.snapshotVersion,p,E,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){$(Gn,"Failed to raise snapshot:",n),await Sh(r,n)}}async function Sh(r,e,t){if(!as(e))throw e;r.vu.add(1),await qu(r),r.Fu.set("Offline"),t||(t=()=>UI(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{$(Gn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await rB(r)})}function $I(r,e){return e().catch(t=>Sh(r,t,e))}async function Ua(r){let e=le(r),t=Xr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:Hs;for(;MR(e);)try{let s=await kR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,GR(e,s)}catch(s){await Sh(e,s)}JI(e)&&zI(e)}function MR(r){return wi(r)&&r.gu.length<10}function GR(r,e){r.gu.push(e);let t=Xr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function JI(r){return wi(r)&&!Xr(r).ur()&&r.gu.length>0}function zI(r){Xr(r).start()}async function UR(r){Xr(r).Fr()}async function HR(r){let e=Xr(r);for(let t of r.gu)e.vr(t.mutations)}async function jR(r,e,t){let n=r.gu.shift(),s=Eg.from(n,e,t);await $I(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ua(r)}async function qR(r,e){e&&Xr(r).Sr&&await(async function(n,s){if((function(a){return cS(a)&&a!==U.ABORTED})(s.code)){let i=n.gu.shift();Xr(n).Er(),await $I(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ua(n)}})(r,e),JI(r)&&zI(r)}async function Lw(r,e){let t=le(r);t.asyncQueue.verifyOperationInProgress(),$(Gn,"RemoteStore received new credentials");let n=wi(t);t.vu.add(3),await qu(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await rB(t)}async function sm(r,e){let t=le(r);e?(t.vu.delete(2),await rB(t)):e||(t.vu.add(2),await qu(t),t.Fu.set("Unknown"))}function Ha(r){return r.Mu||(r.Mu=(function(t,n,s){let i=le(t);return i.Mr(),new $f(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:xR.bind(null,r),wn:FR.bind(null,r),Sn:LR.bind(null,r),yr:VR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),Ym(r)?Qm(r):r.Fu.set("Unknown")):(await r.Mu.stop(),KI(r))})),r.Mu}function Xr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=le(t);return i.Mr(),new Jf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:UR.bind(null,r),Sn:qR.bind(null,r),Dr:HR.bind(null,r),Cr:jR.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await Ua(r)):(await r.Nu.stop(),r.gu.length>0&&($(Gn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Qe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var im=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new un,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new W(U.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Xm(r,e){if(Qe("AsyncQueue",`${e}: ${r}`),as(r))return new W(U.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eu="IndexBackfiller",am=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){$(eu,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();$(eu,`Documents written: ${t}`)}catch(t){as(t)?$(eu,"Ignoring IndexedDB error during index backfill: ",t):await is(t)}await this.Ju(6e4)})}},om=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return k.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return $(eu,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>($(eu,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=RD(i);Tm(a,n)>0&&(n=a)}),new Bn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WI="firestore_clients";function Vw(r,e){return`${WI}_${r}_${e}`}var QI="firestore_mutations";function Mw(r,e,t){let n=`${QI}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var YI="firestore_targets";function lf(r,e){return`${YI}_${r}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pn="SharedClientState",Ph=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new W(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Qe(Pn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},tu=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new W(n.error.code,n.error.message))),i?new r(e,n.state,s):(Qe(Pn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Nh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=Rm();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=sD(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Qe(Pn,`Failed to parse client data for instance '${e}': ${t}`),null)}},um=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Qe(Pn,`Failed to parse online state: ${e}`),null)}},Pu=class{constructor(){this.activeTargetIds=Rm()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},nu=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new Ue(Ce),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=Vw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new Pu),this.hc=new RegExp(`^${WI}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${QI}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${YI}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(Vw(this.persistenceKey,n));if(s){let i=Nh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(lf(this.persistenceKey,e));if(s){let i=tu.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(lf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return $(Pn,"READ",e,t),t}setItem(e,t){$(Pn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){$(Pn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if($(Pn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Qe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=St.Lr;if(i!=null)try{let o=JSON.parse(i);Y(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Qe(Pn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==St.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new Ph(this.currentUser,e,t,n),i=Mw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=Mw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=lf(this.persistenceKey,e),i=new tu(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return Nh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Ph.tc(new gt(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return tu.tc(s,t)}Vc(e){return um.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);$(Pn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=Rm();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Oh=class{constructor(){this.Qc=new Pu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Pu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XI(){return typeof window<"u"?window:null}function Tl(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||te.comparator(t.key,n.key):(t,n)=>te.comparator(t.key,n.key),this.keyedMap=Os(),this.sortedSet=new Ue(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kh=class{constructor(){this.Kc=new Ue(te.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ie(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},La=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Nu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Yh(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cm=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},lm=class{constructor(){this.queries=Gw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=le(t),i=s.queries;s.queries=Gw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new W(U.ABORTED,"Firestore shutting down"))}};function Gw(){return new _n(r=>mI(r),Yh)}async function ZI(r,e){let t=le(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new cm,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=Xm(a,`Initialization of query '${Ke(e.query)?ir(e.query):Wo(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Zm(t)}async function eT(r,e){let t=le(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function KR(r,e){let t=le(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&Zm(t)}function $R(r,e,t){let n=le(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function Zm(r){r.Yc.forEach(e=>{e.next()})}var hm;(function(r){r.Default="default",r.Cache="cache"})(hm||(hm={}));var xh=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new La(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=La.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==hm.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fh=class{constructor(e){this.key=e}},Lh=class{constructor(e){this.key=e}},Bm=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ye(),this.mutatedKeys=ye(),this.Rl=Ke(e)?Fg(e):Sm(e),this.Al=new Nu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new kh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,p)=>{let E=s.get(d),g=FI(this.query,p)?p:null,N=!!E&&this.mutatedKeys.has(E.key),L=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),z=!1;E&&g?E.data.isEqual(g.data)?N!==L&&(n.track({type:3,doc:g}),z=!0):this.pl(E,g)||(n.track({type:2,doc:g}),z=!0,(c&&this.Rl(g,c)>0||l&&this.Rl(g,l)<0)&&(o=!0)):!E&&g?(n.track({type:0,doc:g}),z=!0):E&&!g&&(n.track({type:1,doc:E}),z=!0,(c||l)&&(o=!0)),z&&(g?(a=a.add(g),i=L?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(Ke(this.query)){let d=[];a.forEach(g=>d.push(g));let p=xI(this.query,d),E=new Nu(Fg(this.query));for(let g of p)E=E.add(g);a.forEach(g=>{E.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=E}else{let d=this.yl(this.query);for(;a.size>h;){let p=d==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return Ke(e)?af(e)?.limit:e.limit||void 0}yl(e){if(Ke(e)){let t=af(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Ke(e)){let n=af(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(E,g){let N=L=>{switch(L){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Bt:L})}};return N(E)-N(g)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new La(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new kh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=ye(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Lh(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Fh(n))}),t}vl(e){this.Tl=e.cu,this.Il=ye();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return La.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},ja="SyncEngine",dm=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},fm=class{constructor(e){this.key=e,this.Cl=!1}},pm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new _n(o=>mI(o),Yh),this.Ml=new Map,this.Nl=new Set,this.Bl=new Ue(te.comparator),this.Ll=new Map,this.$l=new Su,this.Ul={},this.kl=new Map,this.Ql=Yr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function JR(r,e,t=!0){let n=iB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await tT(n,e,t,!0),s}async function zR(r,e){let t=iB(r);await tT(t,e,!0,!1)}async function tT(r,e,t,n){let s=await vh(r.localStore,Ke(e)?e:Zt(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await eC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&sB(r.remoteStore,s),o}async function eC(r,e,t,n,s){r.Kl=(d,p,E)=>(async function(N,L,z,ee){let Q=L.view.dl(z);Q.Xa&&(Q=await Zg(N.localStore,L.query,!1).then(({documents:b})=>L.view.dl(b,Q)));let Be=ee&&ee.targetChanges.get(L.targetId),Ee=ee&&ee.targetMismatches.get(L.targetId)!=null,de=L.view.applyChanges(Q,N.isPrimaryClient,Be,Ee);return gm(N,L.targetId,de.Sl),de.snapshot})(r,d,p,E);let i=await Zg(r.localStore,e,!0),a=new Bm(e,i.cu),o=a.dl(i.documents),c=lu.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);gm(r,t,l.Sl);let h=new dm(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function WR(r,e,t){let n=le(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!Yh(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await xa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Fa(n.remoteStore,s.targetId),Va(n,s.targetId)}).catch(is)):(Va(n,s.targetId),await xa(n.localStore,s.targetId,!0))}async function QR(r,e){let t=le(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Fa(t.remoteStore,n.targetId))}async function YR(r,e,t){let n=sC(r);try{let s=await(function(a,o){let c=le(a),l=Ve.now(),h=o.reduce((E,g)=>E.add(g.key),ye()),d,p;return c.persistence.runTransaction("Locally write mutations","readwrite",E=>{let g=st(),N=ye();return c.su.getEntries(E,h).next(L=>{g=L,g.forEach((z,ee)=>{ee.isValidDocument()||(N=N.add(z))})}).next(()=>c.localDocuments.getOverlayedDocuments(E,g)).next(L=>{d=L;let z=[];for(let ee of o){let Q=rS(ee,d.get(ee.key).overlayedDocument);Q!=null&&z.push(new En(ee.key,Q,mD(Q.value.mapValue),Ut.exists(!0)))}return c.mutationQueue.addMutationBatch(E,l,z,o)}).next(L=>{p=L;let z=L.applyToLocalDocumentSet(d,N);return c.documentOverlayCache.saveOverlays(E,L.batchId,z)})}).then(()=>({batchId:p.batchId,changes:kD(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new Ue(Ce)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await os(n,s.changes),await Ua(n.remoteStore)}catch(s){let i=Xm(s,"Failed to persist write");t.reject(i)}}async function nT(r,e){let t=le(r);try{let n=await NR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(Y(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?Y(a.Cl,14607):s.removedDocuments.size>0&&(Y(a.Cl,42227),a.Cl=!1))}),await os(t,n,e)}catch(n){await is(n)}}function Uw(r,e,t){let n=le(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=le(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let p of d.zc)p.Zc(o)&&(l=!0)}),l&&Zm(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function XR(r,e,t){let n=le(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new Ue(te.comparator);a=a.insert(i,Dt.newNoDocument(i,pe.min()));let o=ye().add(i),c=new Ea(pe.min(),new Map,new Ue(Ce),a,st(),o);await nT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),rC(n)}else await xa(n.localStore,e,!1).then(()=>Va(n,e,t)).catch(is)}async function ZR(r,e){let t=le(r),n=e.batch.batchId;try{let s=await PR(t.localStore,e);nC(t,n,null),tC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await os(t,s)}catch(s){await is(s)}}async function eP(r,e,t){let n=le(r);try{let s=await(function(a,o){let c=le(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(Y(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);nC(n,e,t),tC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await os(n,s)}catch(s){await is(s)}}function tC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function nC(r,e,t){let n=le(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function Va(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||rT(r,n)})}function rT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Fa(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),rC(r))}function gm(r,e,t){for(let n of t)n instanceof Fh?(r.$l.addReference(n.key,e),tP(r,n)):n instanceof Lh?($(ja,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||rT(r,n.key)):ie(19791,{Gl:n})}function tP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||($(ja,"New document in limbo: "+t),r.Nl.add(n),rC(r))}function rC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new te(be.fromString(e)),n=r.Ql.next();r.Ll.set(n,new fm(t)),r.Bl=r.Bl.insert(t,n),sB(r.remoteStore,new mi(Zt(Ga(t.path)),n,"TargetPurposeLimboResolution",St.Lr))}}async function os(r,e,t){let n=le(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=Qg.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=le(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>k.forEach(l,p=>k.forEach(p.Ua,E=>h.persistence.referenceDelegate.addReference(d,p.targetId,E)).next(()=>k.forEach(p.ka,E=>h.persistence.referenceDelegate.removeReference(d,p.targetId,E)))))}catch(d){if(!as(d))throw d;$(zm,"Failed to update sequence numbers: "+d)}for(let d of l){let p=d.targetId;if(!d.fromCache){let E=h.nu.get(p),g=E.snapshotVersion,N=E.withLastLimboFreeSnapshotVersion(g);h.nu=h.nu.insert(p,N)}}})(n.localStore,i))}async function nP(r,e){let t=le(r);if(!t.currentUser.isEqual(e)){$(ja,"User change. New user:",e.toKey());let n=await GI(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new W(U.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await os(t,n.ou)}}function rP(r,e){let t=le(r),n=t.Ll.get(e);if(n&&n.Cl)return ye().add(n.key);{let s=ye(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function sP(r,e){let t=le(r),n=await Zg(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&gm(t,e.targetId,s.Sl),s}async function iP(r,e){let t=le(r);return em(t.localStore,e).then(n=>os(t,n))}async function aP(r,e,t,n){let s=le(r),i=await(function(o,c){let l=le(o),h=le(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(p=>p?l.localDocuments.getDocuments(d,p):k.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await Ua(s.remoteStore):t==="acknowledged"||t==="rejected"?(nC(s,e,n||null),tC(s,e),(function(o,c){le(le(o).mutationQueue).cs(c)})(s.localStore,e)):ie(6720,"Unknown batchState",{jl:t}),await os(s,i)):$(ja,"Cannot apply mutation batch with id: "+e)}async function oP(r,e){let t=le(r);if(iB(t),sC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await Hw(t,n.toArray());t.ql=!0,await sm(t.remoteStore,!0);for(let i of s)sB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(Va(t,a),xa(t.localStore,a,!0))),Fa(t.remoteStore,a)}),await s,await Hw(t,n),(function(a){let o=le(a);o.Ll.forEach((c,l)=>{Fa(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new Ue(te.comparator)})(t),t.ql=!1,await sm(t.remoteStore,!1)}}async function Hw(r,e,t){let n=le(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await vh(n.localStore,Ke(c[0])?c[0]:Zt(c[0]));for(let l of c){let h=n.Ol.get(l),d=await sP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await HI(n.localStore,a);o=await vh(n.localStore,l),await eC(n,sT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function sT(r){return Zn(r)?r:PD(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function uP(r){return(function(t){return le(le(t).persistence).La()})(le(r).localStore)}async function cP(r,e,t,n){let s=le(r);if(s.ql)return void $(ja,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(Ke(i[0]))switch(sr(i[0])){case"collection_group":case"collection":a=await em(s.localStore,BI(i[0]));break;case"documents":a=await(function(l,h){let d=le(l),p=ye(...ch(h).map(E=>te.fromPath(E)));return d.persistence.runTransaction("Get documents for pipeline","readonly",E=>d.su.getEntries(E,p)).then(E=>E)})(s.localStore,i[0]);break;default:cn(""),a=Os()}else a=await em(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Ea.createSynthesizedRemoteEventForCurrentChange(e,t==="current",xe.EMPTY_BYTE_STRING);await os(s,a,o);break}case"rejected":await xa(s.localStore,e,!0),Va(s,e,n);break;default:ie(64155,t)}}async function lP(r,e,t){let n=iB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){$(ja,"Adding an already active target "+s);continue}let i=await HI(n.localStore,s),a=await vh(n.localStore,i);await eC(n,sT(i),a.targetId,!1,a.resumeToken),sB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await xa(n.localStore,s,!1).then(()=>{Fa(n.remoteStore,s),Va(n,s)}).catch(is)}}function iB(r){let e=le(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=nT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=rP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=XR.bind(null,e),e.Fl.yr=KR.bind(null,e.eventManager),e.Fl.Wl=$R.bind(null,e.eventManager),e}function sC(r){let e=le(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=ZR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=eP.bind(null,e),e}var Zr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Wh(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return MI(this.persistence,new Ah,e.initialUser,this.serializer)}Hl(e){return new Ru(Th.Jo,this.serializer)}zl(e){return new Oh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Zr.provider={build:()=>new Zr};var Vh=class extends Zr{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Y(this.persistence.referenceDelegate instanceof bh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new Xl(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Gt.withCacheSize(this.cacheSizeBytes):Gt.DEFAULT;return new Ru(n=>bh.Jo(n,t),this.serializer)}},Ou=class extends Zr{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await sC(this.Xl.syncEngine),await Ua(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return MI(this.persistence,new Ah,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new Xl(n,e.asyncQueue,t)}Zl(e,t){let n=new om(t,this.persistence);return new am(e.asyncQueue,n)}Hl(e){let t=Jm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Gt.withCacheSize(this.cacheSizeBytes):Gt.DEFAULT;return new Wg(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,XI(),Tl(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Oh}},Mh=class extends Ou{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof nu&&(this.sharedClientState.syncEngine={$c:aP.bind(null,t),Uc:cP.bind(null,t),kc:lP.bind(null,t),La:uP.bind(null,t),Lc:iP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await oP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=XI();if(!nu.En(t))throw new W(U.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=Jm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new nu(t,e.asyncQueue,n,e.clientId,e.initialUser)}},es=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Uw(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=nP.bind(null,this.syncEngine),await sm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new lm})()}createDatastore(e){let t=Wh(e.databaseInfo.databaseId),n=SS(e.databaseInfo);return RS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new nm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Uw(this.syncEngine,t,0),(function(){return $l.En()?new $l:new Hf})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new pm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=le(t);$(Gn,"RemoteStore shutting down."),n.vu.add(5),await qu(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};es.provider={build:()=>new es};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ts="FirestoreClient",mm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=gt.UNAUTHENTICATED,this.clientId=ia.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{$(ts,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>($(ts,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new un;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Xm(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function hf(r,e){r.asyncQueue.verifyOperationInProgress(),$(ts,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await GI(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function jw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await hP(r);$(ts,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Lw(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>Lw(e.remoteStore,s)),r._onlineComponents=e}async function hP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){$(ts,"Using user provided OfflineComponentProvider");try{await hf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===U.FAILED_PRECONDITION||s.code===U.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;cn("Error using user provided cache. Falling back to memory cache: "+t),await hf(r,new Zr)}}else $(ts,"Using default OfflineComponentProvider"),await hf(r,new Vh(void 0));return r._offlineComponents}async function iT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?($(ts,"Using user provided OnlineComponentProvider"),await jw(r,r._uninitializedComponentsProvider._online)):($(ts,"Using default OnlineComponentProvider"),await jw(r,new es))),r._onlineComponents}function BP(r){return iT(r).then(e=>e.syncEngine)}async function Cm(r){let e=await iT(r),t=e.eventManager;return t.onListen=JR.bind(null,e.syncEngine),t.onUnlisten=WR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=zR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=QR.bind(null,e.syncEngine),t}function aT(r,e,t,n){let s=new Rh(n),i=new xh(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>ZI(await Cm(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>eT(await Cm(r),i))}}function oT(r,e,t={}){let n=new un;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Rh({next:p=>{h.Lu(),a.enqueueAndForget(()=>eT(i,d));let E=p.docs.has(o);!E&&p.fromCache?l.reject(new W(U.UNAVAILABLE,"Failed to get document because the client is offline.")):E&&p.fromCache&&c&&c.source==="server"?l.reject(new W(U.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new xh(Ga(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ZI(i,d)})(await Cm(r),r.asyncQueue,e,t,n)),n.promise}function uT(r,e){let t=new un;return r.asyncQueue.enqueueAndForget(async()=>YR(await BP(r),e,t)),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iC=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new it(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new dP(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(hr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},dP=class extends iC{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gh=class{convertValue(e,t="none"){switch(nt(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Lr(e))return this.convertToInt32Value(e.mapValue);if(hn(e))return this.convertToDecimal128Value(e.mapValue)}return Ge(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Cn(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return li.instance();case 1:return hi.instance();default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return rs(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[Zs].arrayValue?.values?.map(n=>Ge(n.doubleValue));return new en(t)}convertToBsonObjectId(e){let t=e.fields?.[ei]?.stringValue??"";return new _a(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ba],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=Cn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Ln(xe.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[tr],n=Number(t?.mapValue?.fields?.[su]?.integerValue),s=Number(t?.mapValue?.fields?.[iu]?.integerValue);return new ya(n,s)}convertToRegexValue(e){let t=e.fields?.[Nn]?.mapValue?.fields?.[la]?.stringValue??"",n=e.fields?.[Nn]?.mapValue?.fields?.[ha]?.stringValue??"";return new Ta(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[ss]?.integerValue);return new Ia(t)}convertToDecimal128Value(e){let t=e.fields?.[or]?.stringValue??"";return new wa(t)}convertGeoPoint(e){return new nr(Ge(e.latitude),Ge(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Vu(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(ua(e));default:return null}}convertTimestamp(e){let t=ar(e);return new Ve(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=be.fromString(e);Y($D(n),9688,{name:e});let s=new Fr(n.get(1),n.get(3)),i=new te(n.popFirst(5));return s.isEqual(t)||Qe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cT(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qw="AsyncQueue",Uh=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new zl(this,"async_queue_retry"),this.TE=()=>{let n=Tl();n&&$(qw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Tl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Tl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new un;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!as(e))throw e;$(qw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Qe("INTERNAL UNHANDLED ERROR: ",Kw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=im.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ie(47125,{dE:Kw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Kw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class extends km{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new Uh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Uh(e),this._firestoreClient=void 0,await e}}};function aC(r,e,t){t||(t=Sl);let n=Oi(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(fn(i,e))return s;throw new W(U.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new W(U.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ZD)throw new W(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&ds(e.host)&&gc(e.host),n.initialize({options:e,instanceIdentifier:t})}function Ku(r){if(r._terminated)throw new W(U.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||fP(r),r._firestoreClient}function fP(r){let e=r._freezeSettings(),t=NS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new mm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function oC(r){if(r._initialized&&!r._terminated)throw new W(U.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new un;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!jr.En())return Promise.resolve();let s=n+VI;await jr.delete(s)})(Jm(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function uC(r){return VE(r.app,"firestore",r._databaseId.database),r._delete()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ku=class extends Gh{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ln(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Or=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},xr=class r extends iC{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Ws(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(hr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new W(U.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};xr._jsonSchemaVersion="firestore/documentSnapshot/1.0",xr._jsonSchema={type:Ye("string",xr._jsonSchemaVersion),bundleSource:Ye("string","DocumentSnapshot"),bundleName:Ye("string"),bundle:Ye("string")};var Ws=class extends xr{data(e={}){return super.data(e)}},Qs=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Or(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Ws(this._firestore,this._userDataWriter,n.key,n,new Or(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new W(U.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{Ke(s._snapshot.query)?Fg(s._snapshot.query):Sm(s.query._query);let c=new Ws(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new Ws(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:pP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new W(U.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ia.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function pP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qs._jsonSchemaVersion="firestore/querySnapshot/1.0",Qs._jsonSchema={type:Ye("string",Qs._jsonSchemaVersion),bundleSource:Ye("string","QuerySnapshot"),bundleName:Ye("string"),bundle:Ye("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new W(U.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var $u=class{},lC=class extends $u{};function pT(r,e,...t){let n=[];e instanceof $u&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof hC).length,o=i.filter(c=>c instanceof aB).length;if(a>1||a>0&&o>0)throw new W(U.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var aB=class r extends lC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return mT(e._query,t),new Bi(e.firestore,e.converter,Jh(e._query,t))}_parse(e){let t=xm(e.firestore);return(function(i,a,o,c,l,h,d){let p;if((function(N,L){if(typeof N=="number"&&isNaN(N)&&L!=="=="&&L!=="!="&&L!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(N===null&&L!=="=="&&L!=="!="&&L!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new W(U.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){hT(d,h);let g=[];for(let N of d)g.push(lT(c,i,N));p={arrayValue:{values:g}}}else p=lT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||hT(d,h),p=iI(o,a,d,h==="in"||h==="not-in");return Te.create(l,h,p)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function gT(r,e,t){let n=e,s=hr("where",r);return aB._create(s,n,t)}var hC=class r extends $u{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Pe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)mT(a,c),a=Jh(a,c)})(e._query,t),new Bi(e.firestore,e.converter,Jh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function lT(r,e,t){if(typeof(t=je(t))=="string"){if(t==="")throw new W(U.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!vm(e)&&t.indexOf("/")!==-1)throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(be.fromString(t));if(!te.isDocumentKey(n))throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return ti(r,new te(n))}if(t instanceof it)return ti(r,t._key);throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Fu(t)}.`)}function hT(r,e){if(!Array.isArray(r)||r.length===0)throw new W(U.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function mT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new W(U.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new W(U.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BT(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var BC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=mP(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function CT(r){return new BC(r)}var dC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=es.provider,this._offlineComponentProvider={build:t=>new Ou(t,e?.cacheSizeBytes,this.forceOwnership)}}},fC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=es.provider,this._offlineComponentProvider={build:t=>new Mh(t,e?.cacheSizeBytes)}}};function mP(r){return new dC(r?.forceOwnership)}function ET(){return new fC}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=xm(e)}set(e,t,n){this._verifyNotCommitted();let s=cC(e,this._firestore),i=cT(s.converter,t,n),a=nI(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Ut.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=cC(e,this._firestore),a;return a=typeof(t=je(t))=="string"||t instanceof ci?sI(this._dataReader,"WriteBatch.update",i._key,t,n,s):rI(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Ut.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=cC(e,this._firestore);return this._mutations=this._mutations.concat(new ii(t._key,Ut.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new W(U.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function cC(r,e){if((r=je(r)).firestore!==e)throw new W(U.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _T(r){r=_i(r,it);let e=_i(r.firestore,ns),t=Ku(e);return oT(t,r._key).then(n=>yT(e,r,n))}function oB(r,...e){r=je(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||BT(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(BT(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof it)a=_i(r.firestore,ns),o=Ga(r._key.path),i={next:l=>{e[n]&&e[n](yT(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=_i(r,Bi);a=_i(l.firestore,ns),o=l._query;let h=new ku(a);i={next:d=>{e[n]&&e[n](new Qs(a,h,l,d))},error:e[n+1],complete:e[n+2]},gP(r._query)}let c=Ku(a);return aT(c,o,s,i)}function CP(r,e){let t=Ku(r);return uT(t,e)}function yT(r,e,t){let n=t.docs.get(e._key),s=new ku(r);return new xr(r,s,e._key,n,new Or(t.hasPendingWrites,t.fromCache),e.converter)}function wT(r){return r=_i(r,ns),Ku(r),new pC(r,e=>CP(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dT="@firebase/firestore",fT="4.21.0";(function(e,t=!0){$w(Tr),Ir(new nn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new ns(new jl(n.getProvider("auth-internal")),new Kl(a,n.getProvider("app-check-internal")),rD(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),pn(dT,fT,e),pn(dT,fT,"esm2020")})();var ot=r=>document.getElementById(r),ue=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),uB=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),hB=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),zu=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},Tt=()=>hB(new Date),cB=(r,e)=>{let t=zu(r);return t.setDate(t.getDate()+e),hB(t)},Ju=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],gC=[1,2,3,4,5,6,0],bT=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],lB=r=>{let e=zu(r);return e.getDate()+" "+bT[e.getMonth()].slice(0,3)+" "+e.getFullYear()},DT=r=>Ju[zu(r).getDay()]+", "+lB(r),Un=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},IT=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},mC=(r,e)=>Math.round((Un(e)-Un(r))/60*100)/100,yn=r=>String(Math.round(r*100)/100),wn=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),Di=(r,e)=>(r||"").localeCompare(e||""),CC={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",batal:"Kelas batal"},EC={masa:"Ketepatan masa",sedia:"Persediaan mengajar",libat:"Penglibatan murid",maju:"Kemajuan murid",komu:"Komunikasi dengan pusat"},TT=[["utama","Ringkasan"],["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["bayar","Bayaran"],["prestasi","Prestasi"]];function AT({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrSesi:new Map,hrPrestasi:new Map},s={},i={},a=()=>TT.some(([I])=>I===location.hash.slice(1))?location.hash.slice(1):"utama",o=I=>{c=I,a()!==I&&(location.hash=I),$t(),scrollTo(0,0)},c=a(),l="aktif",h="",d=Tt(),p=Tt().slice(0,7),E="",g=null,N=0,L=cB(Tt(),-100).slice(0,8)+"01",z=(I,F)=>yi(r,"data",e,I,F);function ee(I){i[I]?.(),s[I]={ok:!1,pend:!1};let F=Uu(r,"data",e,I);i[I]=oB(I==="hrSesi"?pT(F,gT("tarikh",">=",L)):F,{includeMetadataChanges:!0},V=>{n[I]=new Map(V.docs.map(w=>[w.id,w.data()])),s[I]={ok:!V.metadata.fromCache,pend:V.metadata.hasPendingWrites},Dn()},V=>{s[I]={ok:!1,pend:!1,ralat:V.code},Dn()})}let Q=I=>{I<L&&(L=I.slice(0,8)+"01",i.hrSesi&&ee("hrSesi"))};function Be(){i.hrGuru||Object.keys(n).forEach(ee)}let Ee=I=>{ot("hrMsg").textContent=I};function de(I,F){let V=wT(r);I.forEach(w=>w(V)),F&&Ee(F),V.commit().catch(w=>Ee(w.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+w.code+"). Cuba lagi."))}function b(){let I=new Map(t().map(V=>[V.emel,V])),F=[];for(let[V,w]of n.hrGuru){let P=w.emel&&I.get(w.emel);P&&I.delete(w.emel),F.push({...w,id:V,akses:!!P,aktif:P?!!P.aktif:w.aktif!==!1,lengkap:!0})}for(let V of I.values())F.push({id:V.emel,emel:V.emel,nama:V.nama||V.emel,akses:!0,aktif:!!V.aktif,lengkap:!1});return F.sort((V,w)=>Di(V.nama,w.nama))}let y=[],D=I=>y.find(F=>F.id===I),v=I=>D(I)?.nama||(I?"Guru dipadam":"Belum ditugaskan"),A=()=>[...n.hrKelas].map(([I,F])=>({...F,id:I,hari:F.hari||[]})).sort((I,F)=>Di(I.mula,F.mula)||Di(I.nama,F.nama)),x=(I,F)=>Un(I.mula)<Un(F.tamat)&&Un(F.mula)<Un(I.tamat),T={rendah:"Sekolah rendah",menengah:"Sekolah menengah"},Et=I=>T[I.tahap]?I.tahap:/tingkatan|menengah/i.test(I.nama||"")?"menengah":"rendah",qt=(I,F)=>(F==="menengah"?I?.kadarM||I?.kadar:I?.kadar||I?.kadarM)||0,Yu=I=>Me("fP","Kadar bayaran",`<select id="fP">${Object.entries(T).map(([F,V])=>`<option value="${F}"${F===I?" selected":""}>${V}</option>`).join("")}</select>`,"full"),Ii=(I,F)=>I.mula===F.mula&&I.tamat===F.tamat,us=(I,F)=>I.guru?F.filter(V=>V.id!==I.id&&V.guru===I.guru&&V.hari.some(w=>I.hari.includes(w))&&x(V,I)):[],dr=(I,F)=>us(I,F).filter(V=>!Ii(V,I)),Xu=(I,F)=>us(I,F).filter(V=>Ii(V,I));function fr(I,F=A(),V=null){let w=zu(I).getDay(),P=[],J=new Set;V??=[...n.hrSesi].filter(([,re])=>re.tarikh===I);let X=new Map(V),me=(re,ae,$e)=>{let Xe=ae?.status?ae:$e,Fe={id:re,tarikh:I,kelas:$e?.id||ae?.kelas||"",nama:ae?.status?ae.nama:$e.nama,guru:Xe.guru||"",mula:Xe.mula,tamat:Xe.tamat,luar:!!ae?.luar,ganti:ae?.ganti||"",tanda:!!ae?.status,tahap:Et(Xe)};Fe.status=ae?.status||"",Fe.jam=ae&&ae.mula===Fe.mula&&ae.tamat===Fe.tamat?ae.jam:mC(Fe.mula,Fe.tamat),Fe.ajar=Fe.status==="hadir"||Fe.status==="lewat"?Fe.guru:Fe.status==="tidak"?Fe.ganti:"",Fe.kadar=ae?.kadar&&ae.kadarGuru===Fe.ajar?ae.kadar:qt(D(Fe.ajar),Fe.tahap),Fe.sen=Fe.ajar?Math.round(Fe.jam*Fe.kadar*100):0,J.add(re),P.push(Fe)};for(let re of F)if(re.hari.includes(w)&&(!re.sejak||re.sejak<=I)){let ae=I+"_"+re.id;me(ae,X.get(ae),re)}for(let[re,ae]of V)!J.has(re)&&ae.status&&me(re,ae,null);P.sort((re,ae)=>Di(re.mula,ae.mula)||Di(re.nama,ae.nama));for(let re of P){let ae=re.ajar?P.filter($e=>$e.ajar===re.ajar&&Ii($e,re)).reduce(($e,Xe)=>Xe.kadar>$e.kadar?Xe:$e):re;re.gabung=ae===re?"":ae.nama,re.kira=re.ajar&&ae===re?re.jam:0,ae!==re&&(re.sen=0)}return P}function $a(I,F){let V=A(),w=new Map,P=[];for(let J of n.hrSesi){let X=J[1].tarikh;X>=I&&X<=F&&(w.get(X)||w.set(X,[]).get(X)).push(J)}for(let J=I;J<=F;J=cB(J,1))P.push(...fr(J,V,w.get(J)||[]));return P}function pr(I,F,V){let w={...I,...F},P=w.status==="hadir"||w.status==="lewat"?w.guru:w.status==="tidak"?w.ganti:"",J=n.hrSesi.get(I.id),X=P?J?.kadar&&J.kadarGuru===P?J.kadar:qt(D(P),w.tahap):0,me={tarikh:w.tarikh,kelas:w.kelas,nama:w.nama,guru:w.guru,mula:w.mula,tamat:w.tamat,status:w.status,ganti:w.ganti||"",tahap:w.tahap,jam:w.jam,kadar:X,kadarGuru:X?P:"",luar:w.luar};return re=>re.set(z("hrSesi",I.id),me)}let Hn=(I,F,V=y.filter(w=>w.aktif||w.id===I))=>`<option value="">${F}</option>`+V.map(w=>`<option value="${ue(w.id)}"${w.id===I?" selected":""}>${ue(w.nama)}${w.aktif?"":" (tidak aktif)"}</option>`).join("")+(I&&!D(I)?`<option value="${ue(I)}" selected>Guru dipadam</option>`:"");function Ja(I,F){let V=y.filter(w=>w.aktif&&w.id!==I.guru||w.id===I.ganti);return`<select data-ganti="${ue(I.id)}" data-f="ganti${ue(I.id)}" aria-label="Guru ganti untuk ${ue(I.nama)}, ${lB(I.tarikh)}"><option value="">Tiada guru ganti</option>`+V.map(w=>{let P=F.some(J=>J.id!==I.id&&x(J,I)&&!(Ii(J,I)&&J.guru===I.guru)&&(J.ajar===w.id||!J.status&&J.guru===w.id));return`<option value="${ue(w.id)}"${w.id===I.ganti?" selected":""}>${ue(w.nama)}${P?" (ada kelas lain)":""}</option>`}).join("")+(I.ganti&&!D(I.ganti)?`<option value="${ue(I.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let tn=(I,F)=>`<div class="stat"><b>${I}</b><span>${F}</span></div>`,Kt=(I,F="")=>`<span class="htag ${F}">${I}</span>`,dn=I=>IT(I.mula)+" \u2013 "+IT(I.tamat),jn=I=>`<p class="card">${I}</p>`,fB={utama(){let I=Tt(),F=fr(I),V=A(),{L:w,baki:P}=qn(I.slice(0,7)),J=y.filter(ae=>ae.aktif),X=V.filter(ae=>!D(ae.guru)?.aktif).length,me=J.filter(ae=>!qt(ae)).length,re=[];return P&&re.push([`${P} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"',"Tanda"]),X&&re.push([`${X} kelas perlu guru`,'data-papar="jadual"',"Tugaskan"]),me&&re.push([`${me} guru aktif belum ada kadar sejam`,'data-papar="guru"',"Lengkapkan"]),V.length||re.push(["Belum ada kelas dalam jadual",'data-papar="jadual"',"Tambah kelas"]),`<div class="stats">${tn(J.length,"guru aktif")}${tn(F.length,"kelas hari ini")}${tn(yn(Math.round(w.reduce((ae,$e)=>ae+$e.jam,0)*100)/100),"jam mengajar bulan ini")}${tn(wn(w.reduce((ae,$e)=>ae+$e.sen,0)),"bayaran "+Ti(I.slice(0,7))+" setakat ini")}</div>
  <div class="hgrid" style="margin-top:24px">${re.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${re.map(([ae,$e,Xe])=>`<div class="hganti hlaku"><span>${ae}</span><button class="hpaut" type="button" ${$e}>${Xe}</button></div>`).join("")}</div></article>`:""}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${F.map(ae=>`<div class="hganti hlaku"><div><b>${ue(ae.nama)}</b><div class="small">${dn(ae)} \xB7 ${ue(v(ae.guru))}${ae.ajar&&ae.ajar!==ae.guru?", diganti "+ue(v(ae.ajar)):""}</div></div>${Kt(CC[ae.status]||"Belum ditanda",ae.status==="hadir"?"ok":ae.status==="tidak"?"me":ae.status?"am":"")}</div>`).join("")||'<p class="small">Tiada kelas hari ini.</p>'}</div>${F.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':""}</article></div>`},guru(){let I=A(),F=y.filter(P=>P.aktif),V=y.length-F.length,w=y.filter(P=>l==="semua"||P.aktif===(l==="aktif"));return`<div class="stats">${tn(F.length,"guru aktif")}${tn(V,"guru tidak aktif")}${tn(I.length,"kelas")}${tn(I.filter(P=>!D(P.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([P,J])=>`<button type="button" data-tapis="${P}" data-f="t${P}" aria-pressed="${l===P}">${J}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${w.map(P=>{let J=I.filter(me=>me.guru===P.id),X=[...new Set(J.flatMap(me=>me.hari.map(re=>re+" "+me.mula+" "+me.tamat)))].reduce((me,re)=>me+mC(...re.split(" ").slice(1)),0);return`<article class="hkad"><div class="hkh"><h3>${ue(P.nama)}</h3>${P.aktif?Kt("Aktif","ok"):Kt("Tidak aktif")}</div>
   <dl><dt>Subjek</dt><dd>${ue(P.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${P.tel?`<a href="tel:${ue(P.tel.replace(/[^\d+]/g,""))}">${ue(P.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${qt(P)?P.kadar&&P.kadarM&&P.kadar!==P.kadarM?`Rendah ${wn(Math.round(P.kadar*100))}<br>Menengah ${wn(Math.round(P.kadarM*100))}`:wn(Math.round(qt(P)*100))+' <span class="small">(rendah dan menengah)</span>':"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${J.length?J.map(me=>ue(me.nama)).join(", ")+` <span class="small">(${yn(X)} jam seminggu)</span>`:"Belum ditugaskan"}</dd><dt>App bacaan</dt><dd>${P.akses?ue(P.emel):"Tiada"}</dd>${P.catatan?`<dt>Catatan</dt><dd>${ue(P.catatan)}</dd>`:""}</dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${ue(P.id)}">${P.lengkap?"Edit":"Lengkapkan maklumat"}</button>${P.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${ue(P.id)}">Tugaskan kelas</button>`:""}<button class="${P.aktif?"del":"btn"}" type="button" data-status="${ue(P.id)}">${P.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${w.length?"":jn(y.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){let I=A(),F=I.filter(V=>!h||(h==="-"?!D(V.guru)?.aktif:V.guru===h));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${y.map(V=>`<option value="${ue(V.id)}"${h===V.id?" selected":""}>${ue(V.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${F.length?`<div class="hminggu">${gC.map(V=>{let w=F.filter(P=>P.hari.includes(V));return`<div class="hhari${w.length?"":" kos"}"><h3>${Ju[V]}</h3>${w.map(P=>{let J=D(P.guru),X=dr({...P,hari:[V]},I);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${ue(P.id)}" aria-label="Edit ${ue(P.nama)}, ${Ju[V]} ${dn(P)}, ${ue(v(P.guru))}"><span class="small">${dn(P)}</span><b>${ue(P.nama)}</b><span>${ue(v(P.guru))}</span>${P.guru&&!J?.aktif||!P.guru?Kt("Perlu guru","me"):""}${X.length?Kt("Bertindih","me"):""}${Xu({...P,hari:[V]},I).length?Kt("Gabungan","am"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:jn(I.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let I=fr(d),F=I.filter(w=>!w.status&&D(w.guru)?.aktif).length,V=d>Tt();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${d}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${d!==Tt()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${DT(d)}</h2>${V&&I.length?'<p class="small">Tarikh ini belum tiba. Jika guru sudah maklum tidak dapat hadir, tanda Tidak hadir dan pilih guru ganti awal.</p>':""}
  ${F&&!V?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${F} yang belum ditanda sebagai hadir</button></div>`:""}
  ${I.map(w=>`<article class="hrow"><div class="hinfo"><span class="small">${dn(w)}</span><b>${ue(w.nama)}</b><span>${ue(v(w.guru))} ${w.luar?Kt("Luar jadual"):""}${!w.tanda&&!D(w.guru)?.aktif?Kt("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${ue(v(w.guru))} untuk ${ue(w.nama)}">${Object.entries(CC).map(([P,J])=>`<button type="button" data-tanda="${P}" data-s="${ue(w.id)}" data-f="${P+ue(w.id)}" aria-pressed="${w.status===P}"${V&&P!=="tidak"&&P!=="batal"?" disabled":""}>${J}</button>`).join("")}</div>
   <div class="hlagi">${w.status==="tidak"?`<div><span class="lbl">Guru ganti</span>${Ja(w,I)}</div>`:""}${w.gabung?`<p class="small">${ue(v(w.ajar))}: kelas gabungan dengan ${ue(w.gabung)}. Bayaran dikira sekali sahaja.</p>`:w.ajar?`<div class="hjam"><label class="lbl" for="j${ue(w.id)}">Jam dibayar</label><input id="j${ue(w.id)}" data-jam="${ue(w.id)}" data-f="j${ue(w.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${yn(w.jam)}"></div><p class="small">${ue(v(w.ajar))}: ${w.kadar?`${yn(w.jam)} jam \xD7 ${wn(Math.round(w.kadar*100))} = <b>${wn(w.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||jn("Tiada kelas dalam jadual pada hari ini.")}`},bayar(){let{L:I,baki:F}=qn(),V=[],w=new Date;for(let J=0;J<24;J++){let X=new Date(w.getFullYear(),w.getMonth()-J,1);V.push(hB(X).slice(0,7))}let P=I.reduce((J,X)=>[J[0]+X.n,J[1]+X.jam,J[2]+X.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${V.map(J=>`<option value="${J}"${J===p?" selected":""}>${Ti(J)}</option>`).join("")}</select></div>${I.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${F?`<p class="card"><b>${F} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${I.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${I.map(J=>`<tr><td><b>${ue(v(J.id))}</b></td><td>${J.n}</td><td>${J.ganti}</td><td>${yn(J.jam)}</td><td><b>${wn(J.sen)}</b>${J.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${ue(J.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${P[0]}</td><td>${I.reduce((J,X)=>J+X.ganti,0)}</td><td>${yn(P[1])}</td><td><b>${wn(P[2])}</b></td><td></td></tr></tfoot></table>`:jn("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam mengajar yang dihadiri \xD7 kadar sejam. Guru yang tidak hadir tidak dibayar bagi sesi itu. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let I=Tt(),F=$a(cB(I,-89),I),V=[...n.hrPrestasi].map(([X,me])=>({...me,id:X})).sort((X,me)=>Di(me.tarikh,X.tarikh)),w=y.filter(X=>X.aktif),P=(X,me)=>me?Math.round(X/me*100)+"%":"\u2013",J=V.filter(X=>!E||X.guru===E);return`<div class="hbar"><h2 class="hh2">Ringkasan 90 hari lepas</h2><button class="btn" type="button" data-borang="prestasi">Tambah penilaian</button></div>
  ${w.length?`<table class="stack"><thead><tr><th>Guru</th><th>Kehadiran</th><th>Tepat masa</th><th>Jam mengajar</th><th>Kelas ganti diambil</th><th>Penilaian terkini</th></tr></thead><tbody>${w.map(X=>{let me=F.filter(Je=>Je.guru===X.id),re=me.filter(Je=>Je.status==="hadir").length,ae=me.filter(Je=>Je.status==="lewat").length,$e=me.filter(Je=>Je.status==="tidak").length,Xe=F.filter(Je=>Je.ajar===X.id),Fe=V.find(Je=>Je.guru===X.id);return`<tr><td><b>${ue(X.nama)}</b></td><td>${P(re+ae,re+ae+$e)}</td><td>${P(re,re+ae)}</td><td>${yn(Xe.reduce((Je,tc)=>Je+tc.kira,0))}</td><td>${Xe.filter(Je=>Je.guru!==X.id&&!Je.gabung).length}</td><td>${Fe?Zu(Fe)+" / 5":"Belum dinilai"}</td></tr>`}).join("")}</tbody></table><p class="small">Kelas batal tidak menjejaskan peratus kehadiran.</p>`:jn("Belum ada guru aktif.")}
  <div class="hbar" style="margin-top:28px"><h2 class="hh2">Rekod penilaian</h2><div class="hsel"><label class="lbl" for="hpG">Guru</label><select id="hpG" data-f="hpG">${Hn(E,"Semua guru",y)}</select></div></div>
  ${J.length?`<div class="hgrid">${J.map(X=>`<article class="hkad"><div class="hkh"><h3>${ue(v(X.guru))}</h3>${Kt(Zu(X)+" / 5","ok")}</div><p class="small">${lB(X.tarikh)}</p><dl class="hn">${Object.entries(EC).map(([me,re])=>`<dt>${re}</dt><dd>${X.nilai?.[me]||"\u2013"} / 5</dd>`).join("")}</dl>${X.catatan?`<p style="white-space:pre-line">${ue(X.catatan)}</p>`:""}<div class="acts"><button class="btn alt" type="button" data-borang="prestasi" data-id="${ue(X.id)}">Edit</button><button class="del" type="button" data-padam="hrPrestasi" data-id="${ue(X.id)}">Padam</button></div></article>`).join("")}</div>`:jn("Belum ada penilaian.")}`}},Zu=I=>{let F=Object.values(I.nilai||{}).filter(Boolean);return F.length?(F.reduce((V,w)=>V+w,0)/F.length).toFixed(1):"\u2013"},Ti=I=>bT[+I.slice(5)-1]+" "+I.slice(0,4);function qn(I=p){let F=Tt(),V=I+"-01",w=zu(V),P=hB(new Date(w.getFullYear(),w.getMonth()+1,0)),J=$a(V,P<F?P:F),X=new Map;for(let re of J)if(re.ajar){let ae=X.get(re.ajar)||X.set(re.ajar,{id:re.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(re.ajar);if(ae.S.push(re),re.gabung)continue;ae.n++,ae.jam+=re.kira,ae.sen+=re.sen,re.ajar!==re.guru&&ae.ganti++,re.kadar||ae.tiada++}let me=J.filter(re=>!re.status&&re.tarikh<F);return{L:[...X.values()].sort((re,ae)=>Di(v(re.id),v(ae.id))),baki:me.length,pertama:me[0]?.tarikh}}let Dn=()=>{clearTimeout(N),N=setTimeout($t,30)};function $t(){if(!document.documentElement.hasAttribute("data-masuk"))return;y=b();let I=Object.values(s).find(w=>w.ralat),F=Object.values(s).some(w=>!w.ok);ot("hrStat").textContent=I?"Data guru tidak dapat dibaca ("+I.ralat+"). Buka semula app.":F?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",ot("hrTab").innerHTML=TT.map(([w,P])=>`<button type="button" data-papar="${w}" data-f="p${w}" ${c===w?'aria-current="page"':""}>${P}</button>`).join("");{let w=document.querySelector("#hrTab [aria-current]"),P=ot("hrTab");w&&P.scrollWidth>P.clientWidth&&(P.scrollLeft=w.offsetLeft-(P.clientWidth-w.offsetWidth)/2)}let V=document.activeElement?.dataset?.f;ot("hrIsi").innerHTML=fB[c](),V&&[...document.querySelectorAll("#guru [data-f]")].find(w=>w.dataset.f===V)?.focus({preventScroll:!0})}let Me=(I,F,V,w="")=>`<div class="${w}"><label class="lbl" for="${I}">${F}</label>${V}</div>`,za=I=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${gC.map(F=>`<label><input type="checkbox" name="hari" value="${F}"${I.includes(F)?" checked":""}><span>${Ju[F]}</span></label>`).join("")}</fieldset>`;function Kn(I,F,V,w=""){g=V,ot("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${I}</h2><div class="grid2">${F}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${V?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${V?"Batal":"Tutup"}</button>${w}</div></form>`,ot("hrDlg").open||ot("hrDlg").showModal()}let _e=I=>ot(I).value.trim(),ut={guru(I){let F=D(I)||{aktif:!0},V=I&&F.lengkap&&!F.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrPrestasi.values()].some(w=>w.guru===I||w.ganti===I);Kn(I?"Maklumat guru":"Tambah guru",Me("fN","Nama guru",`<input id="fN" required maxlength="60" value="${ue(F.nama)}">`,"full")+Me("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${ue(F.tel)}" placeholder="Contoh: 0123456789">`)+Me("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${ue(F.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+Me("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${ue(F.mula)}">`,"full")+[["fK","Kadar sejam sekolah rendah (RM)",F.kadar,25],["fKM","Kadar sejam sekolah menengah (RM)",F.kadarM,35]].map(([w,P,J,X])=>Me(w,P,`<input id="${w}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${J||""}" placeholder="Contoh: ${X}">`)).join("")+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'+Me("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${ue(F.emel)}"${F.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(F.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>')+Me("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${ue(F.catatan)}</textarea>`,"full"),()=>{let w=_e("fN"),P=_e("fE").toLowerCase(),J=!!ot("fA")?.checked;if(!w)return"Isi nama guru.";if(P&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(P))return"E-mel tidak lengkap.";if(J&&!P)return"Isi e-mel Google untuk membenarkan log masuk.";if(P&&y.some(re=>re.id!==I&&re.emel===P))return"E-mel ini sudah digunakan oleh guru lain.";if(J&&P===e)return"Ini akaun utama. Ia sudah ada akses.";let X={nama:w,tel:_e("fT"),kadar:Math.round((+_e("fK")||0)*100)/100,kadarM:Math.round((+_e("fKM")||0)*100)/100,subjek:_e("fS"),mula:_e("fM"),emel:P,catatan:_e("fC"),aktif:F.aktif},me=[re=>re.set(z("hrGuru",I||uB()),X)];(J||F.akses&&w!==F.nama)&&me.push(re=>re.set(yi(r,"guru",P),{nama:w,aktif:F.aktif})),de(me,`Maklumat ${w} disimpan.`+(J?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${P}.`:"")),I||(l="aktif")},V?`<button class="del" type="button" data-padam="hrGuru" data-id="${ue(I)}">Padam guru</button>`:"")},tugas(I){let F=D(I),V=A();if(!V.length){ut.kelas("",I);return}Kn("Tugaskan kelas kepada "+ue(F.nama),`<fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${V.map(w=>`<label class="hcek"><input type="checkbox" name="kls" value="${ue(w.id)}"${w.guru===I?" checked":""}><span><b>${ue(w.nama)}</b><br><span class="small">${gC.filter(P=>w.hari.includes(P)).map(P=>Ju[P]).join(", ")}, ${dn(w)}${w.guru===I?"":" \xB7 kini: "+ue(v(w.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${ue(I)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let w=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(X=>X.value)),P=V.filter(X=>w.has(X.id)!==(X.guru===I)),J=V.map(X=>({...X,guru:w.has(X.id)?I:X.guru===I?"":X.guru}));for(let X of J)if(X.guru===I){let me=dr(X,J)[0];if(me)return`Masa bertindih: ${X.nama} dan ${me.nama}.`}P.length&&de(P.map(X=>me=>me.update(z("hrKelas",X.id),{guru:w.has(X.id)?I:""})),`Tugasan kelas ${F.nama} dikemas kini.`)})},kelas(I,F=""){let V=A().find(w=>w.id===I)||{hari:[],guru:F||(h==="-"?"":h),mula:"20:00",tamat:"21:00",sejak:Tt()};Kn(I?"Edit kelas":"Tambah kelas",Me("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${ue(V.nama)}" placeholder="Contoh: Phonics A">`,"full")+Me("fG","Guru",`<select id="fG">${Hn(V.guru,"Belum ditugaskan")}</select>`,"full")+Yu(Et(V))+za(V.hari)+Me("fM","Masa mula",`<input id="fM" type="time" required value="${V.mula}">`)+Me("fT","Masa tamat",`<input id="fT" type="time" required value="${V.tamat}">`)+Me("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${ue(V.sejak)}">`)+(I?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let w={nama:_e("fN"),guru:_e("fG"),tahap:_e("fP"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(X=>+X.value),mula:_e("fM"),tamat:_e("fT"),sejak:_e("fS")};if(!w.nama)return"Isi nama kelas.";if(!w.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(Un(w.tamat)<=Un(w.mula))return"Masa tamat mesti selepas masa mula.";let P=dr({...w,id:I},A())[0];if(P)return`${v(w.guru)} sudah ada kelas ${P.nama} pada masa ini (${dn(P)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;let J=Xu({...w,id:I},A());de([X=>X.set(z("hrKelas",I||uB()),w)],`Kelas ${w.nama} disimpan.`+(J.length?` Kelas gabungan dengan ${J.map(X=>X.nama).join(", ")}, bayaran dikira sekali.`:"")),h="",o("jadual")},I?`<button class="del" type="button" data-padam="hrKelas" data-id="${ue(I)}">Padam kelas</button>`:"")},luar(){Kn("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+Me("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+Me("fG","Guru yang mengajar",`<select id="fG" required>${Hn("","Pilih guru")}</select>`,"full")+Yu("rendah")+Me("fD","Tarikh",`<input id="fD" type="date" required max="${Tt()}" value="${d>Tt()?Tt():d}">`,"full")+Me("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+Me("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let I=_e("fD"),F=_e("fM"),V=_e("fT"),w=_e("fG");if(!_e("fN")||!w||!I)return"Lengkapkan semua maklumat.";if(I>Tt())return"Pilih hari ini atau tarikh yang sudah lepas.";if(Un(V)<=Un(F))return"Masa tamat mesti selepas masa mula.";Q(I);let P={id:I+"_x"+uB(),tarikh:I,kelas:"",nama:_e("fN"),guru:w,tahap:_e("fP"),mula:F,tamat:V,luar:!0,ganti:"",jam:mC(F,V)};de([pr(P,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),d=I})},prestasi(I){let F=n.hrPrestasi.get(I)||{tarikh:Tt(),guru:E,nilai:{}};Kn(I?"Edit penilaian":"Tambah penilaian",Me("fG","Guru",`<select id="fG" required>${Hn(F.guru||"","Pilih guru")}</select>`)+Me("fD","Tarikh",`<input id="fD" type="date" required value="${F.tarikh}">`)+Object.entries(EC).map(([V,w])=>Me("fn_"+V,w,`<select id="fn_${V}" required><option value="">Pilih</option>${[[5,"Cemerlang"],[4,"Baik"],[3,"Memuaskan"],[2,"Perlu dibaiki"],[1,"Lemah"]].map(([P,J])=>`<option value="${P}"${F.nilai?.[V]===P?" selected":""}>${P} \u2013 ${J}</option>`).join("")}</select>`)).join("")+Me("fC","Catatan (pilihan)",`<textarea id="fC" rows="3" maxlength="1000">${ue(F.catatan)}</textarea>`,"full"),()=>{let V={guru:_e("fG"),tarikh:_e("fD"),nilai:Object.fromEntries(Object.keys(EC).map(w=>[w,+_e("fn_"+w)])),catatan:_e("fC")};if(!V.guru)return"Pilih guru.";de([w=>w.set(z("hrPrestasi",I||uB()),V)],`Penilaian ${v(V.guru)} disimpan.`)})}};ot("hrDlg").addEventListener("submit",I=>{I.preventDefault();let F=g?.();if(F){ot("hrErr").textContent=F;return}ot("hrDlg").close(),Dn()});let gr=I=>fr(I.slice(0,10)).find(F=>F.id===I),Wa=(I,F)=>I.dataset.sure?!0:(I.dataset.sure=1,I.textContent=F,!1);function ec(){let I=P=>{let J=String(P??"");return/^[=+\-@\t\r]/.test(J)&&(J="'"+J),'"'+J.replace(/"/g,'""')+'"'},{L:F}=qn(),V=[["Guru","Tarikh","Kelas","Kadar bayaran","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)","Catatan"]];for(let P of F){for(let J of P.S)V.push([v(P.id),J.tarikh,J.nama,T[J.tahap],J.mula+" - "+J.tamat,J.ajar!==J.guru?"Ya, ganti "+v(J.guru):"",yn(J.kira),J.kadar.toFixed(2),(J.sen/100).toFixed(2),J.gabung?"Gabungan dengan "+J.gabung:""]);V.push([v(P.id),"JUMLAH","","","","",yn(P.jam),"",(P.sen/100).toFixed(2),""])}let w=document.createElement("a");w.href=URL.createObjectURL(new Blob(["\uFEFF"+V.map(P=>P.map(I).join(",")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),w.download=`bayaran-guru-${p}.csv`,document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(w.href),6e4)}ot("guru").addEventListener("click",I=>{let F=I.target.closest("button");if(!F||F.type==="submit")return;let V=F.dataset;if("tutup"in V){ot("hrDlg").close();return}if(V.borang){ut[V.borang](V.id||"",V.g);return}if(V.papar){Ee(""),V.papar==="hadir"&&(d=Tt()),o(V.papar);return}if(V.tapis){l=V.tapis,$t();return}if(V.hari){d=V.hari==="0"?Tt():cB(d,+V.hari),Q(d),Ee(""),$t();return}if(V.status){let w=D(V.status);if(w.aktif&&!Wa(F,w.akses?"Pasti? Akses app bacaan juga dihentikan":"Pasti nyahaktifkan?"))return;let P=[],J=!w.aktif;w.lengkap&&P.push(me=>me.update(z("hrGuru",w.id),{aktif:J})),w.akses&&P.push(me=>me.set(yi(r,"guru",w.emel),{nama:w.nama,aktif:J}));let X=A().filter(me=>me.guru===w.id).length;de(P,J?`${w.nama} kini aktif.`:`${w.nama} kini tidak aktif.`+(X?` ${X} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(V.padam){if(!Wa(F,"Pasti padam?"))return;de([w=>w.delete(z(V.padam,V.id))],"Rekod dipadam."),ot("hrDlg").open&&ot("hrDlg").close();return}if(V.tanda){let w=gr(V.s);if(!w)return;let P=w.tanda&&w.status===V.tanda;if(P&&w.luar){if(!Wa(F,"Padam sesi ini?"))return;de([J=>J.delete(z("hrSesi",w.id))],"Sesi luar jadual dipadam.");return}if(!w.guru&&(V.tanda==="hadir"||V.tanda==="lewat")){Ee("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}de([pr(w,{status:P?"":V.tanda})],P?`Tanda untuk ${w.nama} dibuang.`:`${w.nama}: ${CC[V.tanda]}.`);return}if(F.id==="hSemua"){let w=fr(d).filter(P=>!P.status&&D(P.guru)?.aktif);w.length&&de(w.map(P=>pr(P,{status:"hadir"})),`${w.length} sesi ditanda hadir.`);return}if(F.id==="hBaki"){let w=qn(c==="utama"?Tt().slice(0,7):p).pertama;w&&(d=w,o("hadir"));return}if(F.id==="hCsv"){ec();return}if(V.butir){let w=qn().L.find(P=>P.id===V.butir);w&&Kn(`${ue(v(w.id))}, ${Ti(p)}`,`<div class="full">${w.S.map(P=>`<div class="hganti"><div><b>${ue(P.nama)}</b><div class="small">${DT(P.tarikh)}, ${dn(P)}${P.ajar!==P.guru?" \xB7 ganti "+ue(v(P.guru)):""}</div></div><div class="hka">${P.gabung?'<div class="small">Gabungan,<br>dikira sekali</div>':`<b>${wn(P.sen)}</b><div class="small">${yn(P.jam)} jam \xD7 ${wn(Math.round(P.kadar*100))}</div>`}</div></div>`).join("")}<div class="hganti"><b>Jumlah (${yn(w.jam)} jam)</b><b>${wn(w.sen)}</b></div></div>`,null)}}),ot("guru").addEventListener("change",I=>{let F=I.target,V=F.dataset;if(F.id==="hjG")h=F.value,$t();else if(F.id==="hpG")E=F.value,$t();else if(F.id==="hbB")p=F.value,Q(p+"-01"),$t();else if(F.id==="hhT")F.value&&(d=F.value,Q(d),Ee(""),$t());else if(V.ganti){let w=gr(V.ganti);w&&de([pr(w,{ganti:F.value})],F.value?`${v(F.value)} menggantikan ${w.nama} pada ${lB(w.tarikh)}.`:`Guru ganti untuk ${w.nama} dibuang.`)}else if(V.jam){let w=gr(V.jam),P=parseFloat(F.value);if(!w||!(P>=0&&P<=24)){Ee("Jam mesti antara 0 hingga 24."),$t();return}de([pr(w,{jam:Math.round(P*100)/100})],`Jam dibayar untuk ${w.nama} disimpan.`)}});let pB=()=>{Be(),$t()};return addEventListener("hashchange",()=>{let I=a();I!==c&&(c=I,Ee(""),ot("hrDlg").close(),$t(),scrollTo(0,0))}),document.addEventListener("visibilitychange",()=>{document.hidden||Dn()}),addEventListener("online",Dn),addEventListener("offline",Dn),{tengok:pB,lukis:Dn,pend:()=>Object.values(s).some(I=>I.pend),henti(){Object.values(i).forEach(I=>I());for(let I in i)delete i[I]}}}var EP={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},RT=ZB(EP,"pengurusan-guru"),yC=kd(RT),Wu=aC(RT,{localCache:CT({tabManager:ET()})}),jt=r=>document.getElementById(r),PT=document.documentElement,_C="pengurusanGuru_akaun",dB={get(){try{return localStorage.getItem(_C)}catch{return null}},set(r){try{r?localStorage.setItem(_C,r):localStorage.removeItem(_C)}catch{}}},qa="",vT=[],Qu=null,Ka=null;function BB(r,{login:e=!1,out:t=!1,again:n=!1}={}){PT.removeAttribute("data-masuk"),jt("gTxt").textContent=r,jt("gIn").hidden=!e,jt("gOut").hidden=!t,jt("gAgain").hidden=!n}var _P={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};jt("gIn").onclick=async()=>{jt("gErr").textContent="";try{{let r=new ys;r.setCustomParameters({prompt:"select_account"}),await Od(yC,r)}}catch(r){jt("gErr").textContent=_P[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};jt("gAgain").onclick=()=>location.reload();async function yP(){if(Ka?.pend()&&!jt("outBtn").dataset.sure){jt("outBtn").dataset.sure=1,jt("hrMsg").textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}Qu?.(),Ka?.henti(),dB.set(null),await Rd(yC);try{await uC(Wu),await oC(Wu)}catch{}location.reload()}jt("gOut").onclick=jt("outBtn").onclick=yP;function wP(){Qu?.(),Qu=null,Ka?.henti(),dB.set(null),BB(qa+" tiada akses. App ini hanya untuk akaun utama pusat.",{out:!0,again:!0})}function ST(){Qu||(PT.setAttribute("data-masuk",""),jt("akaun").textContent=qa,dB.set(qa),Ka??=AT({db:Wu,me:qa,akses:()=>vT}),Qu=oB(Uu(Wu,"guru"),r=>{vT=r.docs.map(e=>({emel:e.id,...e.data()})),Ka.lukis()},()=>{}),Ka.tengok())}Sd(yC,async r=>{if(!r){BB("Log masuk dengan akaun utama pusat.",{login:!0});return}qa=(r.email||"").toLowerCase();let e=dB.get()===qa;e?ST():BB("Menyemak akses\u2026",{out:!0});try{if((await _T(yi(Wu,"sistem","utama"))).metadata.fromCache)throw{code:"unavailable"};ST()}catch(t){t.code==="permission-denied"?wP():e||BB('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});})();
