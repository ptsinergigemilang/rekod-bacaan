(()=>{var lE=()=>{};/**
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
 */var dE=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},tb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},fE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,p=(o&15)<<2|l>>6,E=l&63;c||(E=64,a||(p=64)),n.push(t[h],t[d],t[p],t[E])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(dE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):tb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new NB;let p=i<<2|o>>4;if(n.push(p),l!==64){let E=o<<4&240|l>>2;if(n.push(E),d!==64){let g=l<<6&192|d;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},NB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},nb=function(r){let e=dE(r);return fE.encodeByteArray(e,!0)},kB=function(r){return nb(r).replace(/\./g,"")},gc=function(r){try{return fE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function xB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var rb=()=>xB().__FIREBASE_DEFAULTS__,sb=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},ib=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ab=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,hE=new Set;function RB(r){hE.has(r)||(hE.add(r),console.warn(`[@firebase/util] ${r}`))}function ob(r){if(typeof r!="string")return!1;let e=ab.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function ub(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(RB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!ib.test(t))RB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];ob(s)||(RB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var cb=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&gc(r[1]);return e?ub(JSON.parse(e)):void 0},mc=()=>{try{return lE()||rb()||sb()||cb()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},pE=r=>mc()?.emulatorHosts?.[r];var FB=()=>mc()?.config,LB=r=>mc()?.[`_${r}`];/**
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
 */var xi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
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
 */function Qe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function gE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Qe())}function mE(){let r=mc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function CE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function EE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function _E(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function yE(){let r=Qe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function VB(){return!mE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function MB(){return!mE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Cc(){try{return typeof indexedDB=="object"}catch{return!1}}function wE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var lb="FirebaseError",Gt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=lb,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Jn.prototype.create)}},Jn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?hb(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new Gt(s,o,n)}};function hb(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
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
 */function DE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function dn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(BE(i)&&BE(a)){if(!dn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function BE(r){return r!==null&&typeof r=="object"}/**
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
 */function Fi(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Li(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Vi(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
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
 */function IE(r,e){let t=new OB(r,e);return t.subscribe.bind(t)}var OB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Bb(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=PB),s.error===void 0&&(s.error=PB),s.complete===void 0&&(s.complete=PB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Bb(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function PB(){}/**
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
 */var bP=14400*1e3;/**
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
 */function $e(r){return r&&r._delegate?r._delegate:r}/**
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
 */function ms(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ec(r){return(await fetch(r,{credentials:"include"})).ok}/**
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
 */var tn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Cs="[DEFAULT]";/**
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
 */var GB=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new xi;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(fb(e))try{this.getOrInitializeService({instanceIdentifier:Cs})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Cs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Cs){return this.instances.has(e)}getOptions(e=Cs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:db(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Cs){return this.component?this.component.multipleInstances?e:Cs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function db(r){return r===Cs?void 0:r}function fb(r){return r.instantiationMode==="EAGER"}/**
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
 */var _c=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new GB(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var TE;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(TE||(TE={}));var bE;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(bE||(bE={}));/**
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
 */var pb=[],Te;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Te||(Te={}));var gb={debug:Te.DEBUG,verbose:Te.VERBOSE,info:Te.INFO,warn:Te.WARN,error:Te.ERROR,silent:Te.SILENT},mb=Te.INFO,Cb={[Te.DEBUG]:"log",[Te.VERBOSE]:"log",[Te.INFO]:"info",[Te.WARN]:"warn",[Te.ERROR]:"error"},Eb=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=Cb[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Dr=class{constructor(e){this.name=e,this._logLevel=mb,this._logHandler=Eb,this._userLogHandler=null,pb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?gb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Te.DEBUG,...e),this._logHandler(this,Te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Te.VERBOSE,...e),this._logHandler(this,Te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Te.INFO,...e),this._logHandler(this,Te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Te.WARN,...e),this._logHandler(this,Te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Te.ERROR,...e),this._logHandler(this,Te.ERROR,...e)}};var _b=(r,e)=>e.some(t=>r instanceof t),AE,vE;function yb(){return AE||(AE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function wb(){return vE||(vE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var SE=new WeakMap,HB=new WeakMap,RE=new WeakMap,UB=new WeakMap,qB=new WeakMap;function Db(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Tn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&SE.set(t,r)}).catch(()=>{}),qB.set(e,r),e}function Ib(r){if(HB.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});HB.set(r,e)}var jB={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return HB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||RE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Tn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function PE(r){jB=r(jB)}function Tb(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(yc(this),e,...t);return RE.set(n,e.sort?e.sort():[e]),Tn(n)}:wb().includes(r)?function(...e){return r.apply(yc(this),e),Tn(SE.get(this))}:function(...e){return Tn(r.apply(yc(this),e))}}function bb(r){return typeof r=="function"?Tb(r):(r instanceof IDBTransaction&&Ib(r),_b(r,yb())?new Proxy(r,jB):r)}function Tn(r){if(r instanceof IDBRequest)return Db(r);if(UB.has(r))return UB.get(r);let e=bb(r);return e!==r&&(UB.set(r,e),qB.set(e,r)),e}var yc=r=>qB.get(r);function OE(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=Tn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Tn(a.result),c.oldVersion,c.newVersion,Tn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var Ab=["get","getKey","getAll","getAllKeys","count"],vb=["put","add","delete","clear"],KB=new Map;function NE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(KB.get(e))return KB.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=vb.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Ab.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return KB.set(e,i),i}PE(r=>({...r,get:(e,t,n)=>NE(e,t)||r.get(e,t,n),has:(e,t)=>!!NE(e,t)||r.has(e,t)}));/**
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
 */var JB=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Sb(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function Sb(r){return r.getComponent()?.type==="VERSION"}var zB="@firebase/app",kE="0.16.8";/**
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
 */var bn=new Dr("@firebase/app"),Rb="@firebase/app-compat",Pb="@firebase/analytics-compat",Nb="@firebase/analytics",Ob="@firebase/app-check-compat",kb="@firebase/app-check",xb="@firebase/auth",Fb="@firebase/auth-compat",Lb="@firebase/crashlytics",Vb="@firebase/database",Mb="@firebase/data-connect",Gb="@firebase/database-compat",Ub="@firebase/functions",Hb="@firebase/functions-compat",jb="@firebase/installations",qb="@firebase/installations-compat",Kb="@firebase/messaging",$b="@firebase/messaging-compat",Jb="@firebase/performance",zb="@firebase/performance-compat",Wb="@firebase/remote-config",Qb="@firebase/remote-config-compat",Yb="@firebase/storage",Xb="@firebase/storage-compat",Zb="@firebase/firestore",e0="@firebase/ai",t0="@firebase/firestore-compat",n0="firebase",r0="13.5.0";/**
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
 */var Dc="[DEFAULT]",s0={[zB]:"fire-core",[Rb]:"fire-core-compat",[Nb]:"fire-analytics",[Pb]:"fire-analytics-compat",[kb]:"fire-app-check",[Ob]:"fire-app-check-compat",[xb]:"fire-auth",[Fb]:"fire-auth-compat",[Lb]:"fire-cls",[Vb]:"fire-rtdb",[Mb]:"fire-data-connect",[Gb]:"fire-rtdb-compat",[Ub]:"fire-fn",[Hb]:"fire-fn-compat",[jb]:"fire-iid",[qb]:"fire-iid-compat",[Kb]:"fire-fcm",[$b]:"fire-fcm-compat",[Jb]:"fire-perf",[zb]:"fire-perf-compat",[Wb]:"fire-rc",[Qb]:"fire-rc-compat",[Yb]:"fire-gcs",[Xb]:"fire-gcs-compat",[Zb]:"fire-fst",[t0]:"fire-fst-compat",[e0]:"fire-vertex","fire-js":"fire-js",[n0]:"fire-js-all"};/**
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
 */var Ic=new Map,i0=new Map,WB=new Map;function xE(r,e){try{r.container.addComponent(e)}catch(t){bn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Ir(r){let e=r.name;if(WB.has(e))return bn.debug(`There were multiple attempts to register component ${e}.`),!1;WB.set(e,r);for(let t of Ic.values())xE(t,r);for(let t of i0.values())xE(t,r);return!0}function Mi(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function ME(r,e,t=Dc){Mi(r,e).clearInstance(t)}function Jt(r){return r==null?!1:r.settings!==void 0}/**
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
 */var a0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},zn=new Jn("app","Firebase",a0);/**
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
 */var QB=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new tn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw zn.create("app-deleted",{appName:this._name})}};/**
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
 */var Tr=r0;function ed(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Dc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw zn.create("bad-app-name",{appName:String(s)});if(t||(t=FB()),!t)throw zn.create("no-options");let i=Ic.get(s);if(i)if(dn(t,i.options)){if(dn(n,i.config))return i;throw zn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw zn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new _c(s);for(let c of WB.values())a.addComponent(c);let o=new QB(t,n,a);return Ic.set(s,o),o}function td(r=Dc){let e=Ic.get(r);if(!e&&r===Dc&&FB())return ed();if(!e)throw zn.create("no-app",{appName:r});return e}function fn(r,e,t){let n=s0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),bn.warn(a.join(" "));return}Ir(new tn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var o0="firebase-heartbeat-database",u0=1,mo="firebase-heartbeat-store",$B=null;function GE(){return $B||($B=OE(o0,u0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(mo)}catch(t){console.warn(t)}}}}).catch(r=>{throw zn.create("idb-open",{originalErrorMessage:r.message})})),$B}async function c0(r){try{let t=(await GE()).transaction(mo),n=await t.objectStore(mo).get(UE(r));return await t.done,n}catch(e){if(e instanceof Gt)bn.warn(e.message);else{let t=zn.create("idb-get",{originalErrorMessage:e?.message});bn.warn(t.message)}}}async function FE(r,e){try{let n=(await GE()).transaction(mo,"readwrite");await n.objectStore(mo).put(e,UE(r)),await n.done}catch(t){if(t instanceof Gt)bn.warn(t.message);else{let n=zn.create("idb-set",{originalErrorMessage:t?.message});bn.warn(n.message)}}}function UE(r){return`${r.name}!${r.options.appId}`}/**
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
 */var l0=1024,h0=30,YB=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new XB(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=LE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>h0){let s=d0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){bn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=LE(),{heartbeatsToSend:t,unsentEntries:n}=B0(this._heartbeatsCache.heartbeats),s=kB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return bn.warn(e),""}}};function LE(){return new Date().toISOString().substring(0,10)}function B0(r,e=l0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),VE(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),VE(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var XB=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Cc()?wE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await c0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return FE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return FE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function VE(r){return kB(JSON.stringify({version:2,heartbeats:r})).length}function d0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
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
 */function f0(r){Ir(new tn("platform-logger",e=>new JB(e),"PRIVATE")),Ir(new tn("heartbeat",e=>new YB(e),"PRIVATE")),fn(zB,kE,r),fn(zB,kE,"esm2020"),fn("fire-js","")}/**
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
 */var ZB="firebase-js-sdk-policy",p0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],wc,HE=!1;function jE(r){if(!p0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function g0(){if(wc===void 0){wc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{wc=r.createPolicy(ZB,{createScriptURL:jE})}catch{HE=!0}}return wc}function qE(r,e){jE(e);let t=g0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw HE&&bn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ZB}" Trusted Types policy. To fix this, add "${ZB}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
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
 */f0("");var m0="firebase",C0="13.5.1";/**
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
 */fn(m0,C0,"app");/**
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
 */function h_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var B_=h_,d_=new Jn("auth","Firebase",h_());/**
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
 */var Pc=new Dr("@firebase/auth");function _o(r,...e){Pc.logLevel<=Te.WARN&&Pc.warn(`Auth (${Tr}): ${r}`,...e)}function bc(r,...e){Pc.logLevel<=Te.ERROR&&Pc.error(`Auth (${Tr}): ${r}`,...e)}/**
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
 */function pn(r,...e){throw Td(r,...e)}function nn(r,...e){return Td(r,...e)}function bo(r,e,t){let n={...B_(),[e]:t};return new Jn("auth","Firebase",n).create(e,{appName:r.name})}function Es(r){return bo(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function E0(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&pn(r,"argument-error"),bo(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Td(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return d_.create(r,...e)}function Be(r,e,...t){if(!r)throw Td(e,...t)}function An(r){let e="INTERNAL ASSERTION FAILED: "+r;throw bc(e),new Error(e)}function _s(r,e){r||An(e)}/**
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
 */function ud(){return typeof self<"u"&&self.location?.href||""}function _0(){return KE()==="http:"||KE()==="https:"}function KE(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function y0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(_0()||EE()||"connection"in navigator)?navigator.onLine:!0}function w0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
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
 */var ys=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,_s(t>e,"Short delay should be less than long delay!"),this.isMobile=gE()||_E()}get(){return y0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function bd(r,e){_s(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var Nc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;An("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;An("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;An("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var D0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var I0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],T0=new ys(3e4,6e4),f_=new WeakMap;function b0(r){return r instanceof Gt?f_.get(r):void 0}function dt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function At(r,e,t,n,s={}){return p_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=Fi({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return CE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&ms(r.emulatorConfig.host)&&(l.credentials="include"),Nc.fetch()(await g_(r,r.config.apiHost,t,o),l)})}async function p_(r,e,t){r._canInitEmulator=!1;let n={...D0,...e};try{let s=new cd(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Eo(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=Eo(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=Eo(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=Eo(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?bo(r,d,l):nn(r,d)}throw i.ok||f_.set(h,i.status),h}}catch(s){if(s instanceof Gt)throw s;pn(r,"network-request-failed",{message:String(s)})}}async function As(r,e,t,n,s={}){let i=await At(r,e,t,n,s);return"mfaPendingCredential"in i&&pn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function g_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?bd(r.config,s):`${r.config.apiScheme}://${s}`;return I0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function A0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var cd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(nn(this.auth,"network-request-failed")),T0.get())})}};function Eo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=nn(r,e,n);return s.customData._tokenResponse=t,s}/**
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
 */function $E(r){return r!==void 0&&r.enterprise!==void 0}var Oc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return A0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function m_(r,e){return At(r,"GET","/v2/recaptchaConfig",dt(r,e))}/**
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
 */async function v0(r,e){return At(r,"POST","/v1/accounts:delete",e)}async function kc(r,e){return At(r,"POST","/v1/accounts:lookup",e)}/**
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
 */function yo(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function C_(r,e=!1){let t=$e(r),n=await t.getIdToken(e),s=Ad(n);Be(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:yo(nd(s.auth_time)),issuedAtTime:yo(nd(s.iat)),expirationTime:yo(nd(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function nd(r){return Number(r)*1e3}function Ad(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return bc("JWT malformed, contained fewer than 3 sections"),null;try{let s=gc(t);return s?JSON.parse(s):(bc("Failed to decode base64 JWT payload"),null)}catch(s){return bc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function JE(r){let e=Ad(r);return Be(e,"internal-error"),Be(typeof e.exp<"u","internal-error"),Be(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ao(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw vd(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function vd(r){return r instanceof Gt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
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
 */var ld=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(vd(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=b0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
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
 */var vo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=yo(this.lastLoginAt),this.creationTime=yo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function xc(r){let e=r.auth,t=await r.getIdToken(),n=await Ao(r,kc(e,{idToken:t}));Be(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?__(s.providerUserInfo):[],a=S0(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new vo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function E_(r){let e=$e(r);await xc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function S0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function __(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function R0(r,e){let t=await p_(r,{},async()=>{let n=Fi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await g_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&ms(r.emulatorConfig.host)&&(c.credentials="include"),Nc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function P0(r,e){return At(r,"POST","/v2/accounts:revokeToken",dt(r,e))}/**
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
 */var wo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Be(e.idToken,"internal-error"),Be(typeof e.idToken<"u","internal-error"),Be(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):JE(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Be(e.length!==0,"internal-error");let t=JE(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Be(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await R0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(Be(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(Be(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(Be(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return An("not implemented")}};/**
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
 */function br(r,e){Be(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Wn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new ld(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new vo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Ao(this,this.stsTokenManager.getToken(this.auth,e));if(Be(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){_o(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return C_(this,e)}reload(){return E_(this)}_assign(e){this!==e&&(Be(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Be(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await xc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Jt(this.auth.app))return Promise.reject(Es(this.auth));let e=await this.getIdToken();return await Ao(this,v0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:p,isAnonymous:E,providerData:g,stsTokenManager:O}=t;Be(d&&O,e,"internal-error");let V=wo.fromJSON(this.name,O);Be(typeof d=="string",e,"internal-error"),br(n,e.name),br(s,e.name),Be(typeof p=="boolean",e,"internal-error"),Be(typeof E=="boolean",e,"internal-error"),br(i,e.name),br(a,e.name),br(o,e.name),br(c,e.name),br(l,e.name),br(h,e.name);let W=new r({uid:d,auth:e,email:s,emailVerified:p,displayName:n,isAnonymous:E,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:V,createdAt:l,lastLoginAt:h});return g&&Array.isArray(g)&&(W.providerData=g.map(ee=>({...ee}))),c&&(W._redirectEventId=c),W}static async _fromIdTokenResponse(e,t,n=!1){let s=new wo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await xc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];Be(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?__(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new wo;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new vo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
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
 */var zE=new Map;function Qn(r){_s(r instanceof Function,"Expected a class definition");let e=zE.get(r);return e?(_s(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,zE.set(r,e),e)}/**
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
 */var Fc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Fc.type="NONE";var hd=Fc;/**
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
 */function Ac(r,e,t){return`firebase:${r}:${e}:${t}`}var Do=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Ac(this.userKey,i.apiKey,a),this.fullPersistenceKey=Ac("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Wn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await kc(this.auth,{idToken:e}).catch(()=>{});return t?Wn._fromGetAccountInfoResponse(this.auth,t,e):null}return Wn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Qn(hd),e,n);let s=Ac(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let g of t){let O=null;try{O=await g._get(s)}catch{o.add(g);continue}if(O)try{let V;if(typeof O=="string"){let W=await kc(e,{idToken:O}).catch(()=>{});if(!W)break;V=await Wn._fromGetAccountInfoResponse(e,W,O)}else V=Wn._fromJSON(e,O);i=V,a=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:O,timedOut:V}=await g._probeAvailability();if(O)return g;V&&(o.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),h=l[0]||Qn(hd),d=null;a&&i&&(a!==h&&(d=i),h=a);let p=c.has(h)?i:null,E=l.filter(g=>g._shouldAllowMigration);return!h._shouldAllowMigration||!E.length&&!c.has(h)?new r(h,e,n,p):(c.has(h)||(h=E[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==h&&!o.has(g))try{await g._remove(s)}catch{}})),new r(h,e,n,p))}};/**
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
 */function WE(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(I_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(y_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(b_(e))return"Blackberry";if(A_(e))return"Webos";if(w_(e))return"Safari";if((e.includes("chrome/")||D_(e))&&!e.includes("edge/"))return"Chrome";if(T_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function y_(r=Qe()){return/firefox\//i.test(r)}function w_(r=Qe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function D_(r=Qe()){return/crios\//i.test(r)}function I_(r=Qe()){return/iemobile/i.test(r)}function T_(r=Qe()){return/android/i.test(r)}function b_(r=Qe()){return/blackberry/i.test(r)}function A_(r=Qe()){return/webos/i.test(r)}function Sd(r=Qe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function N0(r=Qe()){return Sd(r)&&!!window.navigator?.standalone}function O0(){return yE()&&document.documentMode===10}function v_(r=Qe()){return Sd(r)||T_(r)||A_(r)||b_(r)||/windows phone/i.test(r)||I_(r)}/**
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
 */function S_(r,e=[]){let t;switch(r){case"Browser":t=WE(Qe());break;case"Worker":t=`${WE(Qe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Tr}/${n}`}/**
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
 */var Bd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function k0(r,e={}){return At(r,"GET","/v2/passwordPolicy",dt(r,e))}/**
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
 */var x0=6,dd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??x0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var fd=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Lc(this),this.idTokenSubscription=new Lc(this),this.beforeStateQueue=new Bd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=d_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Qn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Do.create(this,e)}catch(n){_o(`Failed to initialize persistence: ${n}`),this.persistenceManager=await Do.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){_o(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&Be(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await kc(this,{idToken:e}),n=await Wn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Jt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return Be(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await xc(e)}catch(i){if(vd(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=w0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Jt(this.app))return Promise.reject(Es(this));let t=e?$e(e):null;return t&&Be(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Be(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Jt(this.app)?Promise.reject(Es(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Jt(this.app)?Promise.reject(Es(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Qn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await k0(this),t=new dd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Jn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await P0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Qn(e)||this._popupRedirectResolver;Be(t,this,"argument-error"),this.redirectPersistenceManager=await Do.create(this,[Qn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=bo(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&Be(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(Be(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=bo(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Be(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=S_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Jt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&_o(`Error while retrieving App Check token: ${e.error}`),e?.token}};function vs(r){return $e(r)}var Lc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=IE(t=>this.observer=t)}get next(){return Be(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var el={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function F0(r){el=r}function R_(r){return el.loadJS(r)}function L0(){return el.recaptchaEnterpriseScript}function V0(){return el.gapiScript}function P_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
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
 */var pd=class{constructor(){this.enterprise=new gd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},gd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var M0="recaptcha-enterprise",Io="NO_RECAPTCHA",QE="onFirebaseAuthREInstanceReady",So=class r{constructor(e){this.type=M0,this.auth=vs(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{m_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Oc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;$E(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Io)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new pd().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&$E(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=L0();c.length!==0&&(c+=o+`&onload=${QE}`),r.scriptInjectionDeferred=new xi,window[QE]=()=>{r.scriptInjectionDeferred?.resolve()},R_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};So.scriptInjectionDeferred=null;async function Co(r,e,t,n=!1,s=!1){let i=new So(r),a;if(s)a=Io;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function To(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Co(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Co(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Co(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Co(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Co(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function G0(r){let e=vs(r),t=await m_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Oc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new So(e).verify().catch(()=>{})}/**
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
 */function N_(r,e){let t=Mi(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(dn(i,e??{}))return s;pn(s,"already-initialized")}return t.initialize({options:e})}function U0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Qn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function O_(r,e,t){let n=vs(r);Be(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=k_(e),{host:a,port:o}=H0(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){Be(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),Be(dn(l,n.config.emulator)&&dn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,ms(a)?Ec(`${i}//${a}${c}`):s||j0()}function k_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function H0(r){let e=k_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:YE(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:YE(a)}}}function YE(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function j0(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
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
 */var ws=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return An("not implemented")}_getIdTokenResponse(e){return An("not implemented")}_linkToIdToken(e,t){return An("not implemented")}_getReauthenticationResolver(e){return An("not implemented")}};/**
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
 */async function q0(r,e){return At(r,"POST","/v1/accounts:signUp",e)}/**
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
 */async function K0(r,e){return As(r,"POST","/v1/accounts:signInWithPassword",dt(r,e))}/**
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
 */async function $0(r,e){return As(r,"POST","/v1/accounts:signInWithEmailLink",dt(r,e))}async function J0(r,e){return As(r,"POST","/v1/accounts:signInWithEmailLink",dt(r,e))}/**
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
 */var Ro=class r extends ws{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return To(e,t,"signInWithPassword",K0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return $0(e,{email:this._email,oobCode:this._password});default:pn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return To(e,n,"signUpPassword",q0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return J0(e,{idToken:t,email:this._email,oobCode:this._password});default:pn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function Gi(r,e){return As(r,"POST","/v1/accounts:signInWithIdp",dt(r,e))}/**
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
 */var z0="http://localhost",Ds=class r extends ws{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):pn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Gi(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Gi(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Gi(e,t)}buildRequest(){let e={requestUri:z0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Fi(t)}return e}};/**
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
 */async function XE(r,e){return At(r,"POST","/v1/accounts:sendVerificationCode",dt(r,e))}async function W0(r,e){return As(r,"POST","/v1/accounts:signInWithPhoneNumber",dt(r,e))}async function Q0(r,e){let t=await As(r,"POST","/v1/accounts:signInWithPhoneNumber",dt(r,e));if(t.temporaryProof)throw Eo(r,"account-exists-with-different-credential",t);return t}var Y0={USER_NOT_FOUND:"user-not-found"};async function X0(r,e){let t={...e,operation:"REAUTH"};return As(r,"POST","/v1/accounts:signInWithPhoneNumber",dt(r,t),Y0)}/**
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
 */var Po=class r extends ws{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return W0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Q0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return X0(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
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
 */function Z0(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function eA(r){let e=Li(Vi(r)).link,t=e?Li(Vi(e)).deep_link_id:null,n=Li(Vi(r)).deep_link_id;return(n?Li(Vi(n)).link:null)||n||t||e||r}var Vc=class r{constructor(e){let t=Li(Vi(e)),n=t.apiKey??null,s=t.oobCode??null,i=Z0(t.mode??null);Be(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=eA(e);try{return new r(t)}catch{return null}}};/**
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
 */var Hi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Ro._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Vc.parseLink(t);return Be(n,"argument-error"),Ro._fromEmailAndCode(e,n.code,n.tenantId)}};Hi.PROVIDER_ID="password";Hi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Hi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var No=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Is=class extends No{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var Oo=class r extends Is{constructor(){super("facebook.com")}static credential(e){return Ds._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Oo.FACEBOOK_SIGN_IN_METHOD="facebook.com";Oo.PROVIDER_ID="facebook.com";/**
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
 */var Ts=class r extends Is{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ds._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Ts.GOOGLE_SIGN_IN_METHOD="google.com";Ts.PROVIDER_ID="google.com";/**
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
 */var ko=class r extends Is{constructor(){super("github.com")}static credential(e){return Ds._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};ko.GITHUB_SIGN_IN_METHOD="github.com";ko.PROVIDER_ID="github.com";/**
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
 */var xo=class r extends Is{constructor(){super("twitter.com")}static credential(e,t){return Ds._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};xo.TWITTER_SIGN_IN_METHOD="twitter.com";xo.PROVIDER_ID="twitter.com";/**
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
 */var Fo=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await Wn._fromIdTokenResponse(e,n,s),a=ZE(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=ZE(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function ZE(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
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
 */var md=class r extends Gt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function x_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?md._fromErrorAndOperation(r,i,e,n):i})}/**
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
 */async function tA(r,e,t=!1){let n=await Ao(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Fo._forOperation(r,"link",n)}/**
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
 */async function nA(r,e,t=!1){let{auth:n}=r;if(Jt(n.app))return Promise.reject(Es(n));let s="reauthenticate";try{let i=await Ao(r,x_(n,s,e,r),t);Be(i.idToken,n,"internal-error");let a=Ad(i.idToken);Be(a,n,"internal-error");let{sub:o}=a;return Be(r.uid===o,n,"user-mismatch"),Fo._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&pn(n,"user-mismatch"),i}}/**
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
 */async function rA(r,e,t=!1){if(Jt(r.app))return Promise.reject(Es(r));let n="signIn",s=await x_(r,n,e),i=await Fo._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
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
 */function F_(r,e,t,n){return $e(r).onIdTokenChanged(e,t,n)}function L_(r,e,t){return $e(r).beforeAuthStateChanged(e,t)}function Rd(r,e,t,n){return $e(r).onAuthStateChanged(e,t,n)}function Pd(r){return $e(r).signOut()}/**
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
 */function e_(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:start",dt(r,e))}function sA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:finalize",dt(r,e))}function iA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:start",dt(r,e))}function aA(r,e){return At(r,"POST","/v2/accounts/mfaEnrollment:finalize",dt(r,e))}var Mc="__sak";/**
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
 */var Gc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Mc,"1"),this.storage.removeItem(Mc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var oA=1e3,uA=10,Uc=class extends Gc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=v_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);O0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,uA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},oA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Uc.type="LOCAL";var V_=Uc;/**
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
 */var cA=1e3;function rd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function sd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Cd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=sd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:rd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=sd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=sd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(p=>p.name===n);h&&t(h.value),l.deleted.find(p=>p.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=rd(n),i=setInterval(()=>{let o=rd(n);o!==s&&(t(o),s=o)},cA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Cd.type="COOKIE";/**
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
 */var Hc=class extends Gc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Hc.type="SESSION";var Nd=Hc;/**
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
 */function lA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var jc=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await lA(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};jc.receivers=[];/**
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
 */function Od(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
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
 */var Ed=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Od("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let p=d;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(p.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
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
 */function vn(){return window}function hA(r){vn().location.href=r}/**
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
 */function M_(){return typeof vn().WorkerGlobalScope<"u"&&typeof vn().importScripts=="function"}async function BA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function dA(){return navigator?.serviceWorker?.controller||null}function fA(){return M_()?self:null}/**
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
 */var G_="firebaseLocalStorageDb",pA=1,ji="firebaseLocalStorage",qc="fbase_key",t_="firebase:auth:idb",gA=800,mA=3,n_=800,Mo=2500,Ui="DB_TIMEOUT",bs=class{constructor(e){this.request=e}toPromise(e=Mo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Ui))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function tl(r,e){return r.transaction([ji],e?"readwrite":"readonly").objectStore(ji)}function CA(){let r=indexedDB.deleteDatabase(G_);return new bs(r).toPromise()}function U_(){let r=indexedDB.open(G_,pA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Ui)))},Mo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(ji,{keyPath:qc})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(ji))n=!0,e(i);else{i.close();try{await CA();let a=await U_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function EA(r,e,t,n=Mo){let s=tl(r,!0).put({[qc]:e,value:t});return new bs(s).toPromise(n)}async function _A(r,e){let t=tl(r,!1).get(e),n=await new bs(t).toPromise();return n===void 0?null:n.value}function yA(r,e,t=Mo){let n=tl(r,!0).delete(e);return new bs(n).toPromise(t)}function wA(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function r_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function id(r,e,t,n=Mo){let s=r.transaction([ji],"readwrite"),i=s.objectStore(ji);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(Ui))}},n),p=g=>{c||(c=!0,clearTimeout(d),a(g))},E=g=>{c||(c=!0,clearTimeout(d),o(g))};try{s.addEventListener("complete",()=>{l&&p(h)}),s.addEventListener("error",()=>E(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>E(wA(s)));let g=i.get(e);g.addEventListener("error",()=>E(g.error)),g.addEventListener("success",()=>{if(!c)try{let O=g.result,V=O?.value??null,{request:W,changed:ee}=t(i,O);if(!W){h={changed:!1,skipped:!0,existingValue:V},l=!0;return}h={changed:ee,skipped:!1,existingValue:V},W.addEventListener("error",()=>E(W.error)),W.addEventListener("success",()=>{l=!0})}catch(O){try{s.abort()}catch{}E(O)}})}catch(g){E(g)}})}var Kc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=U_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===Ui||!t()||n++>mA)throw a}}}async initializeServiceWorkerMessaging(){return M_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=jc._getInstance(fA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await BA(),!this.activeServiceWorker)return;this.sender=new Ed(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||dA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await EA(e,Mc,"1",n_),await yA(e,Mc,n_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ui}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>id(i,e,(a,o)=>({changed:r_(o,t),request:a.put({[qc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>id(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:r_(c,t),request:o.put({[qc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>_A(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ui&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>id(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=tl(i,!1).getAll();return new bs(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&_o(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(t_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(t_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},gA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Kc.type="LOCAL";var H_=Kc;/**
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
 */function s_(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:start",dt(r,e))}function DA(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:finalize",dt(r,e))}function IA(r,e){return At(r,"POST","/v2/accounts/mfaSignIn:finalize",dt(r,e))}/**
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
 */var XP=P_("rcb"),ZP=new ys(3e4,6e4);/**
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
 */var vc="recaptcha";/**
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
 */async function TA(r,e,t){if(!r._getRecaptchaConfig())try{await G0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){Be(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await To(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Io){Be(t?.type===vc,l,"argument-error");let d=await ad(l,h,t);return e_(l,d)}return e_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{Be(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;Be(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await To(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Io){Be(t?.type===vc,h,"argument-error");let p=await ad(h,d,t);return s_(h,p)}return s_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await To(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Io){Be(t?.type===vc,c,"argument-error");let h=await ad(c,l,t);return XE(c,h)}return XE(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function ad(r,e,t){Be(t.type===vc,r,"argument-error");let n=await t.verify();Be(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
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
 */var Lo=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=vs(e)}verifyPhoneNumber(e,t){return TA(this.auth,e,$e(t))}static credential(e,t){return Po._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Po._fromTokenResponse(t,n):null}};Lo.PROVIDER_ID="phone";Lo.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function j_(r,e){return e?Qn(e):(Be(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */var Vo=class extends ws{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Gi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Gi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Gi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function bA(r){return rA(r.auth,new Vo(r),r.bypassAuthState)}function AA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),nA(t,new Vo(r),r.bypassAuthState)}async function vA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),tA(t,new Vo(r),r.bypassAuthState)}/**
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
 */var $c=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return bA;case"linkViaPopup":case"linkViaRedirect":return vA;case"reauthViaPopup":case"reauthViaRedirect":return AA;default:pn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var SA=new ys(2e3,1e4);async function kd(r,e,t){if(Jt(r.app))return Promise.reject(nn(r,"operation-not-supported-in-this-environment"));let n=vs(r);E0(r,e,No);let s=j_(n,t);return new Jc(n,"signInViaPopup",e,s).executeNotNull()}var Jc=class r extends $c{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Be(e,this.auth,"internal-error"),e}async onExecution(){_s(this.filter.length===1,"Popup operations only handle one event");let e=Od();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(nn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(nn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(nn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,SA.get())}};e()}};Jc.currentPopupAction=null;/**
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
 */var RA="pendingRedirect",Sc=new Map,_d=class extends $c{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Sc.get(this.auth._key());if(!e){try{let n=await PA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}Sc.set(this.auth._key(),e)}return this.bypassAuthState||Sc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function PA(r,e){let t=kA(e),n=OA(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function NA(r,e){Sc.set(r._key(),e)}function OA(r){return Qn(r._redirectPersistence)}function kA(r){return Ac(RA,r.config.apiKey,r.name)}/**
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
 */async function xA(r,e,t=!1){if(Jt(r.app))return Promise.reject(Es(r));let n=vs(r),s=j_(n,e),a=await new _d(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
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
 */var FA=600*1e3,yd=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!LA(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!q_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(nn(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=FA&&this.cachedEventUids.clear(),this.cachedEventUids.has(i_(e))}saveEventToCache(e){this.cachedEventUids.add(i_(e)),this.lastProcessedEventTime=Date.now()}};function i_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function q_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function LA(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return q_(r);default:return!1}}/**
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
 */async function VA(r,e={}){return At(r,"GET","/v1/projects",e)}/**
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
 */var MA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,GA=/^https?/;async function UA(r){if(r.config.emulator)return;let{authorizedDomains:e}=await VA(r);for(let t of e)try{if(HA(t))return}catch{}pn(r,"unauthorized-domain")}function HA(r){let e=ud(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!GA.test(t))return!1;if(MA.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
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
 */var jA=new ys(3e4,6e4);function a_(){let r=vn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function qA(r){return new Promise((e,t)=>{function n(){a_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{a_(),t(nn(r,"network-request-failed"))},timeout:jA.get()})}if(vn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(vn().gapi?.load)n();else{let s=P_("iframefcb");return vn()[s]=()=>{gapi.load?n():t(nn(r,"network-request-failed"))},R_(`${V0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Rc=null,e})}var Rc=null;function KA(r){return Rc=Rc||qA(r),Rc}/**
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
 */var $A=new ys(5e3,15e3),JA="__/auth/iframe",zA="emulator/auth/iframe",WA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},QA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function YA(r){let e=r.config;Be(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?bd(e,zA):`https://${r.config.authDomain}/${JA}`,n={apiKey:e.apiKey,appName:r.name,v:Tr},s=QA.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${Fi(n).slice(1)}`}async function XA(r){let e=await KA(r),t=vn().gapi;return Be(t,r,"internal-error"),e.open({where:document.body,url:YA(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:WA,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=nn(r,"network-request-failed"),o=vn().setTimeout(()=>{i(a)},$A.get());function c(){vn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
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
 */var ZA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ev=500,tv=600,nv="_blank",rv="http://localhost",zc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function sv(r,e,t,n=ev,s=tv){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...ZA,width:n.toString(),height:s.toString(),top:i,left:a},l=Qe().toLowerCase();t&&(o=D_(l)?nv:t),y_(l)&&(e=e||rv,c.scrollbars="yes");let h=Object.entries(c).reduce((p,[E,g])=>`${p}${E}=${g},`,"");if(N0(l)&&o!=="_self")return iv(e||"",o),new zc(null);let d=window.open(e||"",o,h);Be(d,r,"popup-blocked");try{d.focus()}catch{}return new zc(d)}function iv(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */var av="__/auth/handler",ov="emulator/auth/handler",uv=encodeURIComponent("fac");async function o_(r,e,t,n,s,i){Be(r.config.authDomain,r,"auth-domain-config-required"),Be(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Tr,eventId:s};if(e instanceof No){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",DE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof Is){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${uv}=${encodeURIComponent(c)}`:"";return`${cv(r)}?${Fi(o).slice(1)}${l}`}function cv({config:r}){return r.emulator?bd(r,ov):`https://${r.authDomain}/${av}`}/**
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
 */var od="webStorageSupport",wd=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Nd,this._completeRedirectFn=xA,this._overrideRedirectResult=NA}async _openPopup(e,t,n,s){_s(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await o_(e,t,n,ud(),s);return sv(e,i,Od())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await o_(e,t,n,ud(),s);return hA(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(_s(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await XA(e),n=new yd(e);return t.register("authEvent",s=>(Be(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(od,{type:od},s=>{let i=s?.[0]?.[od];i!==void 0&&t(!!i),pn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=UA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return v_()||w_()||Sd()}},K_=wd,Wc=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return An("unexpected MultiFactorSessionType")}}},Dd=class r extends Wc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return sA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return DA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Qc=class{constructor(){}static assertion(e){return Dd._fromCredential(e)}};Qc.FACTOR_ID="phone";var Yc=class{static assertionForEnrollment(e,t){return Xc._fromSecret(e,t)}static assertionForSignIn(e,t){return Xc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;Be(typeof t.user?.auth<"u","internal-error");let n=await iA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Zc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};Yc.FACTOR_ID="totp";var Xc=class r extends Wc{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return Be(typeof this.secret<"u",e,"argument-error"),aA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Be(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return IA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Zc=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Tc(e)||Tc(t))&&(n=!0),n&&(Tc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Tc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Tc(r){return typeof r>"u"||r?.length===0}var u_="@firebase/auth",c_="1.13.13";/**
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
 */var Id=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Be(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function lv(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function hv(r){Ir(new tn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;Be(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:S_(r)},l=new fd(n,s,i,c);return U0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Ir(new tn("auth-internal",e=>{let t=vs(e.getProvider("auth").getImmediate());return(n=>new Id(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),fn(u_,c_,lv(r)),fn(u_,c_,"esm2020")}/**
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
 */function Bv(){return document.getElementsByTagName("head")?.[0]??document}function dv(r){return new Promise((e,t)=>{let n=document.createElement("script");try{qE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=nn("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",Bv().appendChild(n)})}/**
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
 */var fv=300,pv=LB("authIdTokenMaxAge")||fv,l_=null,gv=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>pv)return;let s=t?.token;l_!==s&&(l_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function xd(r=td()){let e=Mi(r,"auth");if(e.isInitialized())return e.getImmediate();let t=N_(r,{popupRedirectResolver:K_,persistence:[H_,V_,Nd]}),n=LB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=gv(i.toString());L_(t,a,()=>a(t.currentUser)),F_(t,o=>a(o))}}let s=pE("auth");return s&&O_(t,`http://${s}`),t}F0({loadJS:dv,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});hv("Browser");var $_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},J_={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Yn,Fd;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(A,y){function I(){}I.prototype=y.prototype,A.F=y.prototype,A.prototype=new I,A.prototype.constructor=A,A.D=function(b,v,x){for(var T=Array(arguments.length-2),lt=2;lt<arguments.length;lt++)T[lt-2]=arguments[lt];return y.prototype[v].apply(b,T)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(A,y,I){I||(I=0);let b=Array(16);if(typeof y=="string")for(var v=0;v<16;++v)b[v]=y.charCodeAt(I++)|y.charCodeAt(I++)<<8|y.charCodeAt(I++)<<16|y.charCodeAt(I++)<<24;else for(v=0;v<16;++v)b[v]=y[I++]|y[I++]<<8|y[I++]<<16|y[I++]<<24;y=A.g[0],I=A.g[1],v=A.g[2];let x=A.g[3],T;T=y+(x^I&(v^x))+b[0]+3614090360&4294967295,y=I+(T<<7&4294967295|T>>>25),T=x+(v^y&(I^v))+b[1]+3905402710&4294967295,x=y+(T<<12&4294967295|T>>>20),T=v+(I^x&(y^I))+b[2]+606105819&4294967295,v=x+(T<<17&4294967295|T>>>15),T=I+(y^v&(x^y))+b[3]+3250441966&4294967295,I=v+(T<<22&4294967295|T>>>10),T=y+(x^I&(v^x))+b[4]+4118548399&4294967295,y=I+(T<<7&4294967295|T>>>25),T=x+(v^y&(I^v))+b[5]+1200080426&4294967295,x=y+(T<<12&4294967295|T>>>20),T=v+(I^x&(y^I))+b[6]+2821735955&4294967295,v=x+(T<<17&4294967295|T>>>15),T=I+(y^v&(x^y))+b[7]+4249261313&4294967295,I=v+(T<<22&4294967295|T>>>10),T=y+(x^I&(v^x))+b[8]+1770035416&4294967295,y=I+(T<<7&4294967295|T>>>25),T=x+(v^y&(I^v))+b[9]+2336552879&4294967295,x=y+(T<<12&4294967295|T>>>20),T=v+(I^x&(y^I))+b[10]+4294925233&4294967295,v=x+(T<<17&4294967295|T>>>15),T=I+(y^v&(x^y))+b[11]+2304563134&4294967295,I=v+(T<<22&4294967295|T>>>10),T=y+(x^I&(v^x))+b[12]+1804603682&4294967295,y=I+(T<<7&4294967295|T>>>25),T=x+(v^y&(I^v))+b[13]+4254626195&4294967295,x=y+(T<<12&4294967295|T>>>20),T=v+(I^x&(y^I))+b[14]+2792965006&4294967295,v=x+(T<<17&4294967295|T>>>15),T=I+(y^v&(x^y))+b[15]+1236535329&4294967295,I=v+(T<<22&4294967295|T>>>10),T=y+(v^x&(I^v))+b[1]+4129170786&4294967295,y=I+(T<<5&4294967295|T>>>27),T=x+(I^v&(y^I))+b[6]+3225465664&4294967295,x=y+(T<<9&4294967295|T>>>23),T=v+(y^I&(x^y))+b[11]+643717713&4294967295,v=x+(T<<14&4294967295|T>>>18),T=I+(x^y&(v^x))+b[0]+3921069994&4294967295,I=v+(T<<20&4294967295|T>>>12),T=y+(v^x&(I^v))+b[5]+3593408605&4294967295,y=I+(T<<5&4294967295|T>>>27),T=x+(I^v&(y^I))+b[10]+38016083&4294967295,x=y+(T<<9&4294967295|T>>>23),T=v+(y^I&(x^y))+b[15]+3634488961&4294967295,v=x+(T<<14&4294967295|T>>>18),T=I+(x^y&(v^x))+b[4]+3889429448&4294967295,I=v+(T<<20&4294967295|T>>>12),T=y+(v^x&(I^v))+b[9]+568446438&4294967295,y=I+(T<<5&4294967295|T>>>27),T=x+(I^v&(y^I))+b[14]+3275163606&4294967295,x=y+(T<<9&4294967295|T>>>23),T=v+(y^I&(x^y))+b[3]+4107603335&4294967295,v=x+(T<<14&4294967295|T>>>18),T=I+(x^y&(v^x))+b[8]+1163531501&4294967295,I=v+(T<<20&4294967295|T>>>12),T=y+(v^x&(I^v))+b[13]+2850285829&4294967295,y=I+(T<<5&4294967295|T>>>27),T=x+(I^v&(y^I))+b[2]+4243563512&4294967295,x=y+(T<<9&4294967295|T>>>23),T=v+(y^I&(x^y))+b[7]+1735328473&4294967295,v=x+(T<<14&4294967295|T>>>18),T=I+(x^y&(v^x))+b[12]+2368359562&4294967295,I=v+(T<<20&4294967295|T>>>12),T=y+(I^v^x)+b[5]+4294588738&4294967295,y=I+(T<<4&4294967295|T>>>28),T=x+(y^I^v)+b[8]+2272392833&4294967295,x=y+(T<<11&4294967295|T>>>21),T=v+(x^y^I)+b[11]+1839030562&4294967295,v=x+(T<<16&4294967295|T>>>16),T=I+(v^x^y)+b[14]+4259657740&4294967295,I=v+(T<<23&4294967295|T>>>9),T=y+(I^v^x)+b[1]+2763975236&4294967295,y=I+(T<<4&4294967295|T>>>28),T=x+(y^I^v)+b[4]+1272893353&4294967295,x=y+(T<<11&4294967295|T>>>21),T=v+(x^y^I)+b[7]+4139469664&4294967295,v=x+(T<<16&4294967295|T>>>16),T=I+(v^x^y)+b[10]+3200236656&4294967295,I=v+(T<<23&4294967295|T>>>9),T=y+(I^v^x)+b[13]+681279174&4294967295,y=I+(T<<4&4294967295|T>>>28),T=x+(y^I^v)+b[0]+3936430074&4294967295,x=y+(T<<11&4294967295|T>>>21),T=v+(x^y^I)+b[3]+3572445317&4294967295,v=x+(T<<16&4294967295|T>>>16),T=I+(v^x^y)+b[6]+76029189&4294967295,I=v+(T<<23&4294967295|T>>>9),T=y+(I^v^x)+b[9]+3654602809&4294967295,y=I+(T<<4&4294967295|T>>>28),T=x+(y^I^v)+b[12]+3873151461&4294967295,x=y+(T<<11&4294967295|T>>>21),T=v+(x^y^I)+b[15]+530742520&4294967295,v=x+(T<<16&4294967295|T>>>16),T=I+(v^x^y)+b[2]+3299628645&4294967295,I=v+(T<<23&4294967295|T>>>9),T=y+(v^(I|~x))+b[0]+4096336452&4294967295,y=I+(T<<6&4294967295|T>>>26),T=x+(I^(y|~v))+b[7]+1126891415&4294967295,x=y+(T<<10&4294967295|T>>>22),T=v+(y^(x|~I))+b[14]+2878612391&4294967295,v=x+(T<<15&4294967295|T>>>17),T=I+(x^(v|~y))+b[5]+4237533241&4294967295,I=v+(T<<21&4294967295|T>>>11),T=y+(v^(I|~x))+b[12]+1700485571&4294967295,y=I+(T<<6&4294967295|T>>>26),T=x+(I^(y|~v))+b[3]+2399980690&4294967295,x=y+(T<<10&4294967295|T>>>22),T=v+(y^(x|~I))+b[10]+4293915773&4294967295,v=x+(T<<15&4294967295|T>>>17),T=I+(x^(v|~y))+b[1]+2240044497&4294967295,I=v+(T<<21&4294967295|T>>>11),T=y+(v^(I|~x))+b[8]+1873313359&4294967295,y=I+(T<<6&4294967295|T>>>26),T=x+(I^(y|~v))+b[15]+4264355552&4294967295,x=y+(T<<10&4294967295|T>>>22),T=v+(y^(x|~I))+b[6]+2734768916&4294967295,v=x+(T<<15&4294967295|T>>>17),T=I+(x^(v|~y))+b[13]+1309151649&4294967295,I=v+(T<<21&4294967295|T>>>11),T=y+(v^(I|~x))+b[4]+4149444226&4294967295,y=I+(T<<6&4294967295|T>>>26),T=x+(I^(y|~v))+b[11]+3174756917&4294967295,x=y+(T<<10&4294967295|T>>>22),T=v+(y^(x|~I))+b[2]+718787259&4294967295,v=x+(T<<15&4294967295|T>>>17),T=I+(x^(v|~y))+b[9]+3951481745&4294967295,A.g[0]=A.g[0]+y&4294967295,A.g[1]=A.g[1]+(v+(T<<21&4294967295|T>>>11))&4294967295,A.g[2]=A.g[2]+v&4294967295,A.g[3]=A.g[3]+x&4294967295}n.prototype.v=function(A,y){y===void 0&&(y=A.length);let I=y-this.blockSize,b=this.C,v=this.h,x=0;for(;x<y;){if(v==0)for(;x<=I;)s(this,A,x),x+=this.blockSize;if(typeof A=="string"){for(;x<y;)if(b[v++]=A.charCodeAt(x++),v==this.blockSize){s(this,b),v=0;break}}else for(;x<y;)if(b[v++]=A[x++],v==this.blockSize){s(this,b),v=0;break}}this.h=v,this.o+=y},n.prototype.A=function(){var A=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);A[0]=128;for(var y=1;y<A.length-8;++y)A[y]=0;y=this.o*8;for(var I=A.length-8;I<A.length;++I)A[I]=y&255,y/=256;for(this.v(A),A=Array(16),y=0,I=0;I<4;++I)for(let b=0;b<32;b+=8)A[y++]=this.g[I]>>>b&255;return A};function i(A,y){var I=o;return Object.prototype.hasOwnProperty.call(I,A)?I[A]:I[A]=y(A)}function a(A,y){this.h=y;let I=[],b=!0;for(let v=A.length-1;v>=0;v--){let x=A[v]|0;b&&x==y||(I[v]=x,b=!1)}this.g=I}var o={};function c(A){return-128<=A&&A<128?i(A,function(y){return new a([y|0],y<0?-1:0)}):new a([A|0],A<0?-1:0)}function l(A){if(isNaN(A)||!isFinite(A))return d;if(A<0)return V(l(-A));let y=[],I=1;for(let b=0;A>=I;b++)y[b]=A/I|0,I*=4294967296;return new a(y,0)}function h(A,y){if(A.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(A.charAt(0)=="-")return V(h(A.substring(1),y));if(A.indexOf("-")>=0)throw Error('number format error: interior "-" character');let I=l(Math.pow(y,8)),b=d;for(let x=0;x<A.length;x+=8){var v=Math.min(8,A.length-x);let T=parseInt(A.substring(x,x+v),y);v<8?(v=l(Math.pow(y,v)),b=b.j(v).add(l(T))):(b=b.j(I),b=b.add(l(T)))}return b}var d=c(0),p=c(1),E=c(16777216);r=a.prototype,r.m=function(){if(O(this))return-V(this).m();let A=0,y=1;for(let I=0;I<this.g.length;I++){let b=this.i(I);A+=(b>=0?b:4294967296+b)*y,y*=4294967296}return A},r.toString=function(A){if(A=A||10,A<2||36<A)throw Error("radix out of range: "+A);if(g(this))return"0";if(O(this))return"-"+V(this).toString(A);let y=l(Math.pow(A,6));var I=this;let b="";for(;;){let v=de(I,y).g;I=W(I,v.j(y));let x=((I.g.length>0?I.g[0]:I.h)>>>0).toString(A);if(I=v,g(I))return x+b;for(;x.length<6;)x="0"+x;b=x+b}},r.i=function(A){return A<0?0:A<this.g.length?this.g[A]:this.h};function g(A){if(A.h!=0)return!1;for(let y=0;y<A.g.length;y++)if(A.g[y]!=0)return!1;return!0}function O(A){return A.h==-1}r.l=function(A){return A=W(this,A),O(A)?-1:g(A)?0:1};function V(A){let y=A.g.length,I=[];for(let b=0;b<y;b++)I[b]=~A.g[b];return new a(I,~A.h).add(p)}r.abs=function(){return O(this)?V(this):this},r.add=function(A){let y=Math.max(this.g.length,A.g.length),I=[],b=0;for(let v=0;v<=y;v++){let x=b+(this.i(v)&65535)+(A.i(v)&65535),T=(x>>>16)+(this.i(v)>>>16)+(A.i(v)>>>16);b=T>>>16,x&=65535,T&=65535,I[v]=T<<16|x}return new a(I,I[I.length-1]&-2147483648?-1:0)};function W(A,y){return A.add(V(y))}r.j=function(A){if(g(this)||g(A))return d;if(O(this))return O(A)?V(this).j(V(A)):V(V(this).j(A));if(O(A))return V(this.j(V(A)));if(this.l(E)<0&&A.l(E)<0)return l(this.m()*A.m());let y=this.g.length+A.g.length,I=[];for(var b=0;b<2*y;b++)I[b]=0;for(b=0;b<this.g.length;b++)for(let v=0;v<A.g.length;v++){let x=this.i(b)>>>16,T=this.i(b)&65535,lt=A.i(v)>>>16,yn=A.i(v)&65535;I[2*b+2*v]+=T*yn,ee(I,2*b+2*v),I[2*b+2*v+1]+=x*yn,ee(I,2*b+2*v+1),I[2*b+2*v+1]+=T*lt,ee(I,2*b+2*v+1),I[2*b+2*v+2]+=x*lt,ee(I,2*b+2*v+2)}for(A=0;A<y;A++)I[A]=I[2*A+1]<<16|I[2*A];for(A=y;A<2*y;A++)I[A]=0;return new a(I,0)};function ee(A,y){for(;(A[y]&65535)!=A[y];)A[y+1]+=A[y]>>>16,A[y]&=65535,y++}function Y(A,y){this.g=A,this.h=y}function de(A,y){if(g(y))throw Error("division by zero");if(g(A))return new Y(d,d);if(O(A))return y=de(V(A),y),new Y(V(y.g),V(y.h));if(O(y))return y=de(A,V(y)),new Y(V(y.g),y.h);if(A.g.length>30){if(O(A)||O(y))throw Error("slowDivide_ only works with positive integers.");for(var I=p,b=y;b.l(A)<=0;)I=Ce(I),b=Ce(b);var v=fe(I,1),x=fe(b,1);for(b=fe(b,2),I=fe(I,2);!g(b);){var T=x.add(b);T.l(A)<=0&&(v=v.add(I),x=T),b=fe(b,1),I=fe(I,1)}return y=W(A,v.j(y)),new Y(v,y)}for(v=d;A.l(y)>=0;){for(I=Math.max(1,Math.floor(A.m()/y.m())),b=Math.ceil(Math.log(I)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),x=l(I),T=x.j(y);O(T)||T.l(A)>0;)I-=b,x=l(I),T=x.j(y);g(x)&&(x=p),v=v.add(x),A=W(A,T)}return new Y(v,A)}r.B=function(A){return de(this,A).h},r.and=function(A){let y=Math.max(this.g.length,A.g.length),I=[];for(let b=0;b<y;b++)I[b]=this.i(b)&A.i(b);return new a(I,this.h&A.h)},r.or=function(A){let y=Math.max(this.g.length,A.g.length),I=[];for(let b=0;b<y;b++)I[b]=this.i(b)|A.i(b);return new a(I,this.h|A.h)},r.xor=function(A){let y=Math.max(this.g.length,A.g.length),I=[];for(let b=0;b<y;b++)I[b]=this.i(b)^A.i(b);return new a(I,this.h^A.h)};function Ce(A){let y=A.g.length+1,I=[];for(let b=0;b<y;b++)I[b]=A.i(b)<<1|A.i(b-1)>>>31;return new a(I,A.h)}function fe(A,y){let I=y>>5;y%=32;let b=A.g.length-I,v=[];for(let x=0;x<b;x++)v[x]=y>0?A.i(x+I)>>>y|A.i(x+I+1)<<32-y:A.i(x+I);return new a(v,A.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Fd=J_.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,Yn=J_.Integer=a}).apply(typeof $_<"u"?$_:typeof self<"u"?self:typeof window<"u"?window:{});function ft(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var nl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Xn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ld,mv,qi,Vd,Go,rl,Md,Gd,Ud;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof nl=="object"&&nl];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var m=0;m<u.length-1;m++){var F=u[m];if(!(F in f))break e;f=f[F]}u=u[u.length-1],m=f[u],B=B(m),B!=m&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],m;for(m in B)Object.prototype.hasOwnProperty.call(B,m)&&f.push([m,B[m]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var m=f.slice();return m.push.apply(m,arguments),u.apply(this,m)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(m,F,U){for(var ne=Array(arguments.length-2),Ie=2;Ie<arguments.length;Ie++)ne[Ie-2]=arguments[Ie];return B.prototype[F].apply(m,ne)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function E(u){let B=u.length;if(B>0){let f=Array(B);for(let m=0;m<B;m++)f[m]=u[m];return f}return[]}function g(u,B){for(let m=1;m<arguments.length;m++){let F=arguments[m];var f=typeof F;if(f=f!="object"?f:F?Array.isArray(F)?"array":f:"null",f=="array"||f=="object"&&typeof F.length=="number"){f=u.length||0;let U=F.length||0;u.length=f+U;for(let ne=0;ne<U;ne++)u[f+ne]=F[ne]}else u.push(F)}}class O{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function V(u){a.setTimeout(()=>{throw u},0)}function W(){var u=A;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class ee{constructor(){this.h=this.g=null}add(B,f){let m=Y.get();m.set(B,f),this.h?this.h.next=m:this.g=m,this.h=m}}var Y=new O(()=>new de,u=>u.reset());class de{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Ce,fe=!1,A=new ee,y=()=>{let u=Promise.resolve(void 0);Ce=()=>{u.then(I)}};function I(){for(var u;u=W();){try{u.h.call(u.g)}catch(f){V(f)}var B=Y;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}fe=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function v(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}v.prototype.h=function(){this.defaultPrevented=!0};var x=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function T(u){return/^[\s\xa0]*$/.test(u)}function lt(u,B){v.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(lt,v),lt.prototype.init=function(u,B){let f=this.type=u.type,m=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&lt.Z.h.call(this)},lt.prototype.h=function(){lt.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var yn="closure_listenable_"+(Math.random()*1e6|0),us=0;function rc(u,B,f,m,F){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!m,this.ha=F,this.key=++us,this.da=this.fa=!1}function Hn(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function cs(u,B,f){for(let m in u)B.call(f,u[m],m,u)}function Za(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function eo(u){let B={};for(let f in u)B[f]=u[f];return B}let pr="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Si(u,B){let f,m;for(let F=1;F<arguments.length;F++){m=arguments[F];for(f in m)u[f]=m[f];for(let U=0;U<pr.length;U++)f=pr[U],Object.prototype.hasOwnProperty.call(m,f)&&(u[f]=m[f])}}function wn(u){this.src=u,this.g={},this.h=0}wn.prototype.add=function(u,B,f,m,F){let U=u.toString();u=this.g[U],u||(u=this.g[U]=[],this.h++);let ne=Ri(u,B,m,F);return ne>-1?(B=u[ne],f||(B.fa=!1)):(B=new rc(B,this.src,U,!!m,F),B.fa=f,u.push(B)),B};function jn(u,B){let f=B.type;if(f in u.g){var m=u.g[f],F=Array.prototype.indexOf.call(m,B,void 0),U;(U=F>=0)&&Array.prototype.splice.call(m,F,1),U&&(Hn(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function Ri(u,B,f,m){for(let F=0;F<u.length;++F){let U=u[F];if(!U.da&&U.listener==B&&U.capture==!!f&&U.ha==m)return F}return-1}var en="closure_lm_"+(Math.random()*1e6|0),ht={};function Bn(u,B,f,m,F){if(Array.isArray(B)){for(let U=0;U<B.length;U++)Bn(u,B[U],f,m,F);return null}return f=sc(f),u&&u[yn]?u.J(B,f,o(m)?!!m.capture:!1,F):qn(u,B,f,!1,m,F)}function qn(u,B,f,m,F,U){if(!B)throw Error("Invalid event type");let ne=o(F)?!!F.capture:!!F,Ie=kt(u);if(Ie||(u[en]=Ie=new wn(u)),f=Ie.add(B,f,m,ne,U),f.proxy)return f;if(m=pB(),f.proxy=m,m.src=u,m.listener=f,u.addEventListener)x||(F=ne),F===void 0&&(F=!1),u.addEventListener(B.toString(),m,F);else if(u.attachEvent)u.attachEvent(gr(B.toString()),m);else if(u.addListener&&u.removeListener)u.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return f}function pB(){function u(f){return B.call(u.src,u.listener,f)}let B=Kn;return u}function to(u,B,f,m,F){if(Array.isArray(B))for(var U=0;U<B.length;U++)to(u,B[U],f,m,F);else m=o(m)?!!m.capture:!!m,f=sc(f),u&&u[yn]?(u=u.i,U=String(B).toString(),U in u.g&&(B=u.g[U],f=Ri(B,f,m,F),f>-1&&(Hn(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[U],u.h--)))):u&&(u=kt(u))&&(B=u.g[B.toString()],u=-1,B&&(u=Ri(B,f,m,F)),(f=u>-1?B[u]:null)&&ls(f))}function ls(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[yn])jn(B.i,u);else{var f=u.type,m=u.proxy;B.removeEventListener?B.removeEventListener(f,m,u.capture):B.detachEvent?B.detachEvent(gr(f),m):B.addListener&&B.removeListener&&B.removeListener(m),(f=kt(B))?(jn(f,u),f.h==0&&(f.src=null,B[en]=null)):Hn(u)}}}function gr(u){return u in ht?ht[u]:ht[u]="on"+u}function Kn(u,B){if(u.da)u=!0;else{B=new lt(B,this);let f=u.listener,m=u.ha||u.src;u.fa&&ls(u),u=f.call(m,B)}return u}function kt(u){return u=u[en],u instanceof wn?u:null}var Ne="__closure_events_fn_"+(Math.random()*1e9>>>0);function sc(u){return typeof u=="function"?u:(u[Ne]||(u[Ne]=function(B){return u.handleEvent(B)}),u[Ne])}function Ke(){b.call(this),this.i=new wn(this),this.M=this,this.G=null}d(Ke,b),Ke.prototype[yn]=!0,Ke.prototype.removeEventListener=function(u,B,f,m){to(this,u,B,f,m)};function ye(u,B){var f,m=u.G;if(m)for(f=[];m;m=m.G)f.push(m);if(u=u.M,m=B.type||B,typeof B=="string")B=new v(B,u);else if(B instanceof v)B.target=B.target||u;else{var F=B;B=new v(m,u),Si(B,F)}F=!0;let U,ne;if(f)for(ne=f.length-1;ne>=0;ne--)U=B.g=f[ne],F=hs(U,m,!0,B)&&F;if(U=B.g=u,F=hs(U,m,!0,B)&&F,F=hs(U,m,!1,B)&&F,f)for(ne=0;ne<f.length;ne++)U=B.g=f[ne],F=hs(U,m,!1,B)&&F}Ke.prototype.N=function(){if(Ke.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let m=0;m<f.length;m++)Hn(f[m]);delete u.g[B],u.h--}}this.G=null},Ke.prototype.J=function(u,B,f,m){return this.i.add(String(u),B,!1,f,m)},Ke.prototype.K=function(u,B,f,m){return this.i.add(String(u),B,!0,f,m)};function hs(u,B,f,m){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let F=!0;for(let U=0;U<B.length;++U){let ne=B[U];if(ne&&!ne.da&&ne.capture==f){let Ie=ne.listener,it=ne.ha||ne.src;ne.fa&&jn(u.i,ne),F=Ie.call(it,m)!==!1&&F}}return F&&!m.defaultPrevented}function no(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function Pi(u){u.g=no(()=>{u.g=null,u.i&&(u.i=!1,Pi(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class gB extends b{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:Pi(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Bs(u){b.call(this),this.h=u,this.g={}}d(Bs,b);var D=[];function N(u){cs(u.g,function(B,f){this.g.hasOwnProperty(f)&&ls(B)},u),u.g={}}Bs.prototype.N=function(){Bs.Z.N.call(this),N(this)},Bs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var P=a.JSON.stringify,w=a.JSON.parse,G=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function k(){}function z(){}var _e={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function ie(){v.call(this,"d")}d(ie,v);function oe(){v.call(this,"c")}d(oe,v);var ce={},We=null;function Ae(){return We=We||new Ke}ce.Ia="serverreachability";function je(u){v.call(this,ce.Ia,u)}d(je,v);function $n(u){let B=Ae();ye(B,new je(B))}ce.STAT_EVENT="statevent";function DC(u,B){v.call(this,ce.STAT_EVENT,u),this.stat=B}d(DC,v);function xt(u){let B=Ae();ye(B,new DC(B,u))}ce.Ja="timingevent";function IC(u,B){v.call(this,ce.Ja,u),this.size=B}d(IC,v);function ro(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function so(){this.g=!0}so.prototype.ua=function(){this.g=!1};function OT(u,B,f,m,F,U){u.info(function(){if(u.g)if(U){var ne="",Ie=U.split("&");for(let Me=0;Me<Ie.length;Me++){var it=Ie[Me].split("=");if(it.length>1){let Bt=it[0];it=it[1];let In=Bt.split("_");ne=In.length>=2&&In[1]=="type"?ne+(Bt+"="+it+"&"):ne+(Bt+"=redacted&")}}}else ne=null;else ne=U;return"XMLHTTP REQ ("+m+") [attempt "+F+"]: "+B+`
`+f+`
`+ne})}function kT(u,B,f,m,F,U,ne){u.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+F+"]: "+B+`
`+f+`
`+U+" "+ne})}function Ni(u,B,f,m){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+FT(u,f)+(m?" "+m:"")})}function xT(u,B){u.info(function(){return"TIMEOUT: "+B})}so.prototype.info=function(){};function FT(u,B){if(!u.g)return B;if(!B)return null;try{let U=JSON.parse(B);if(U){for(u=0;u<U.length;u++)if(Array.isArray(U[u])){var f=U[u];if(!(f.length<2)){var m=f[1];if(Array.isArray(m)&&!(m.length<1)){var F=m[0];if(F!="noop"&&F!="stop"&&F!="close")for(let ne=1;ne<m.length;ne++)m[ne]=""}}}}return P(U)}catch{return B}}var ic={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},TC={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},bC;function mB(){}d(mB,k),mB.prototype.g=function(){return new XMLHttpRequest},bC=new mB;function io(u){return encodeURIComponent(String(u))}function LT(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function mr(u,B,f,m){this.j=u,this.i=B,this.l=f,this.S=m||1,this.V=new Bs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new AC}function AC(){this.i=null,this.g="",this.h=!1}var vC={},CB={};function EB(u,B,f){u.M=1,u.A=oc(Dn(B)),u.u=f,u.R=!0,SC(u,null)}function SC(u,B){u.F=Date.now(),ac(u),u.B=Dn(u.A);var f=u.B,m=u.S;Array.isArray(m)||(m=[String(m)]),HC(f.i,"t",m),u.C=0,f=u.j.L,u.h=new AC,u.g=aE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new gB(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,m=u.ba;var F="readystatechange";Array.isArray(F)||(F&&(D[0]=F.toString()),F=D);for(let U=0;U<F.length;U++){let ne=Bn(f,F[U],m||B.handleEvent,!1,B.h||B);if(!ne)break;B.g[ne.key]=ne}B=u.J?eo(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),$n(),OT(u.i,u.v,u.B,u.l,u.S,u.u)}mr.prototype.ba=function(u){u=u.target;let B=this.O;B&&_r(u)==3?B.j():this.Y(u)},mr.prototype.Y=function(u){try{if(u==this.g)e:{let Ie=_r(this.g),it=this.g.ya(),Me=this.g.ca();if(!(Ie<3)&&(Ie!=3||this.g&&(this.h.h||this.g.la()||WC(this.g)))){this.K||Ie!=4||it==7||(it==8||Me<=0?$n(3):$n(2)),_B(this);var B=this.g.ca();this.X=B;var f=VT(this);if(this.o=B==200,kT(this.i,this.v,this.B,this.l,this.S,Ie,B),this.o){if(this.U&&!this.L){t:{if(this.g){var m,F=this.g;if((m=F.g?F.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(m)){var U=m;break t}}U=null}if(u=U)Ni(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,yB(this,u);else{this.o=!1,this.m=3,xt(12),ds(this),ao(this);break e}}if(this.R){u=!0;let Bt;for(;!this.K&&this.C<f.length;)if(Bt=MT(this,f),Bt==CB){Ie==4&&(this.m=4,xt(14),u=!1),Ni(this.i,this.l,null,"[Incomplete Response]");break}else if(Bt==vC){this.m=4,xt(15),Ni(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else Ni(this.i,this.l,Bt,null),yB(this,Bt);if(RC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ie!=4||f.length!=0||this.h.h||(this.m=1,xt(16),u=!1),this.o=this.o&&u,!u)Ni(this.i,this.l,f,"[Invalid Chunked Response]"),ds(this),ao(this);else if(f.length>0&&!this.W){this.W=!0;var ne=this.j;ne.g==this&&ne.aa&&!ne.P&&(ne.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),vB(ne),ne.P=!0,xt(11))}}else Ni(this.i,this.l,f,null),yB(this,f);Ie==4&&ds(this),this.o&&!this.K&&(Ie==4?nE(this.j,this):(this.o=!1,ac(this)))}else ZT(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,xt(12)):(this.m=0,xt(13)),ds(this),ao(this)}}}catch{}};function VT(u){if(!RC(u))return u.g.la();let B=WC(u.g);if(B==="")return"";let f="",m=B.length,F=_r(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return ds(u),ao(u),"";u.h.i=new a.TextDecoder}for(let U=0;U<m;U++)u.h.h=!0,f+=u.h.i.decode(B[U],{stream:!(F&&U==m-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function RC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function MT(u,B){var f=u.C,m=B.indexOf(`
`,f);return m==-1?CB:(f=Number(B.substring(f,m)),isNaN(f)?vC:(m+=1,m+f>B.length?CB:(B=B.slice(m,m+f),u.C=m+f,B)))}mr.prototype.cancel=function(){this.K=!0,ds(this)};function ac(u){u.T=Date.now()+u.H,PC(u,u.H)}function PC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=ro(l(u.aa,u),B)}function _B(u){u.D&&(a.clearTimeout(u.D),u.D=null)}mr.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(xT(this.i,this.B),this.M!=2&&($n(),xt(17)),ds(this),this.m=2,ao(this)):PC(this,this.T-u)};function ao(u){u.j.I==0||u.K||nE(u.j,u)}function ds(u){_B(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,N(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function yB(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||wB(f.h,u))){if(!u.L&&wB(f.h,u)&&f.I==3){try{var m=f.Ba.g.parse(B)}catch{m=null}if(Array.isArray(m)&&m.length==3){var F=m;if(F[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)dc(f),hc(f);else break e;AB(f),xt(18)}}else f.xa=F[1],0<f.xa-f.K&&F[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=ro(l(f.Va,f),6e3));kC(f.h)<=1&&f.ta&&(f.ta=void 0)}else ps(f,11)}else if((u.L||f.g==u)&&dc(f),!T(B))for(F=f.Ba.g.parse(B),B=0;B<F.length;B++){let Me=F[B],Bt=Me[0];if(!(Bt<=f.K))if(f.K=Bt,Me=Me[1],f.I==2)if(Me[0]=="c"){f.M=Me[1],f.ba=Me[2];let In=Me[3];In!=null&&(f.ka=In,f.j.info("VER="+f.ka));let gs=Me[4];gs!=null&&(f.za=gs,f.j.info("SVER="+f.za));let yr=Me[5];yr!=null&&typeof yr=="number"&&yr>0&&(m=1.5*yr,f.O=m,f.j.info("backChannelRequestTimeoutMs_="+m)),m=f;let wr=u.g;if(wr){let pc=wr.g?wr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(pc){var U=m.h;U.g||pc.indexOf("spdy")==-1&&pc.indexOf("quic")==-1&&pc.indexOf("h2")==-1||(U.j=U.l,U.g=new Set,U.h&&(DB(U,U.h),U.h=null))}if(m.G){let SB=wr.g?wr.g.getResponseHeader("X-HTTP-Session-Id"):null;SB&&(m.wa=SB,qe(m.J,m.G,SB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),m=f;var ne=u;if(m.na=iE(m,m.L?m.ba:null,m.W),ne.L){xC(m.h,ne);var Ie=ne,it=m.O;it&&(Ie.H=it),Ie.D&&(_B(Ie),ac(Ie)),m.g=ne}else eE(m);f.i.length>0&&Bc(f)}else Me[0]!="stop"&&Me[0]!="close"||ps(f,7);else f.I==3&&(Me[0]=="stop"||Me[0]=="close"?Me[0]=="stop"?ps(f,7):bB(f):Me[0]!="noop"&&f.l&&f.l.qa(Me),f.A=0)}}$n(4)}catch{}}var GT=class{constructor(u,B){this.g=u,this.map=B}};function NC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function OC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function kC(u){return u.h?1:u.g?u.g.size:0}function wB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function DB(u,B){u.g?u.g.add(B):u.h=B}function xC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}NC.prototype.cancel=function(){if(this.i=FC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function FC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return E(u.i)}var LC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function UT(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let m=u[f].indexOf("="),F,U=null;m>=0?(F=u[f].substring(0,m),U=u[f].substring(m+1)):F=u[f],B(F,U?decodeURIComponent(U.replace(/\+/g," ")):"")}}}function Cr(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof Cr?(this.l=u.l,oo(this,u.j),this.o=u.o,this.g=u.g,uo(this,u.u),this.h=u.h,IB(this,jC(u.i)),this.m=u.m):u&&(B=String(u).match(LC))?(this.l=!1,oo(this,B[1]||"",!0),this.o=co(B[2]||""),this.g=co(B[3]||"",!0),uo(this,B[4]),this.h=co(B[5]||"",!0),IB(this,B[6]||"",!0),this.m=co(B[7]||"")):(this.l=!1,this.i=new ho(null,this.l))}Cr.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(lo(B,VC,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(lo(B,VC,!0),"@"),u.push(io(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(lo(f,f.charAt(0)=="/"?qT:jT,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",lo(f,$T)),u.join("")},Cr.prototype.resolve=function(u){let B=Dn(this),f=!!u.j;f?oo(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var m=u.h;if(f)uo(B,u.u);else if(f=!!u.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var F=B.h.lastIndexOf("/");F!=-1&&(m=B.h.slice(0,F+1)+m)}if(F=m,F==".."||F==".")m="";else if(F.indexOf("./")!=-1||F.indexOf("/.")!=-1){m=F.lastIndexOf("/",0)==0,F=F.split("/");let U=[];for(let ne=0;ne<F.length;){let Ie=F[ne++];Ie=="."?m&&ne==F.length&&U.push(""):Ie==".."?((U.length>1||U.length==1&&U[0]!="")&&U.pop(),m&&ne==F.length&&U.push("")):(U.push(Ie),m=!0)}m=U.join("/")}else m=F}return f?B.h=m:f=u.i.toString()!=="",f?IB(B,jC(u.i)):f=!!u.m,f&&(B.m=u.m),B};function Dn(u){return new Cr(u)}function oo(u,B,f){u.j=f?co(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function uo(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function IB(u,B,f){B instanceof ho?(u.i=B,JT(u.i,u.l)):(f||(B=lo(B,KT)),u.i=new ho(B,u.l))}function qe(u,B,f){u.i.set(B,f)}function oc(u){return qe(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function co(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function lo(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,HT),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function HT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var VC=/[#\/\?@]/g,jT=/[#\?:]/g,qT=/[#\?]/g,KT=/[#\?@]/g,$T=/#/g;function ho(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function fs(u){u.g||(u.g=new Map,u.h=0,u.i&&UT(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=ho.prototype,r.add=function(u,B){fs(this),this.i=null,u=Oi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function MC(u,B){fs(u),B=Oi(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function GC(u,B){return fs(u),B=Oi(u,B),u.g.has(B)}r.forEach=function(u,B){fs(this),this.g.forEach(function(f,m){f.forEach(function(F){u.call(B,F,m,this)},this)},this)};function UC(u,B){fs(u);let f=[];if(typeof B=="string")GC(u,B)&&(f=f.concat(u.g.get(Oi(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return fs(this),this.i=null,u=Oi(this,u),GC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=UC(this,u),u.length>0?String(u[0]):B):B};function HC(u,B,f){MC(u,B),f.length>0&&(u.i=null,u.g.set(Oi(u,B),E(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let m=0;m<B.length;m++){var f=B[m];let F=io(f);f=UC(this,f);for(let U=0;U<f.length;U++){let ne=F;f[U]!==""&&(ne+="="+io(f[U])),u.push(ne)}}return this.i=u.join("&")};function jC(u){let B=new ho;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Oi(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function JT(u,B){B&&!u.j&&(fs(u),u.i=null,u.g.forEach(function(f,m){let F=m.toLowerCase();m!=F&&(MC(this,m),HC(this,F,f))},u)),u.j=B}function zT(u,B){let f=new so;if(a.Image){let m=new Image;m.onload=h(Er,f,"TestLoadImage: loaded",!0,B,m),m.onerror=h(Er,f,"TestLoadImage: error",!1,B,m),m.onabort=h(Er,f,"TestLoadImage: abort",!1,B,m),m.ontimeout=h(Er,f,"TestLoadImage: timeout",!1,B,m),a.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=u}else B(!1)}function WT(u,B){let f=new so,m=new AbortController,F=setTimeout(()=>{m.abort(),Er(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:m.signal}).then(U=>{clearTimeout(F),U.ok?Er(f,"TestPingServer: ok",!0,B):Er(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(F),Er(f,"TestPingServer: error",!1,B)})}function Er(u,B,f,m,F){try{F&&(F.onload=null,F.onerror=null,F.onabort=null,F.ontimeout=null),m(f)}catch{}}function QT(){this.g=new G}function uc(u){this.i=u.Sb||null,this.h=u.ab||!1}d(uc,k),uc.prototype.g=function(){return new cc(this.i,this.h)};function cc(u,B){Ke.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(cc,Ke),r=cc.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,fo(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Bo(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,fo(this)),this.g&&(this.readyState=3,fo(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;qC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function qC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?Bo(this):fo(this),this.readyState==3&&qC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,Bo(this))},r.Na=function(u){this.g&&(this.response=u,Bo(this))},r.ga=function(){this.g&&Bo(this)};function Bo(u){u.readyState=4,u.l=null,u.j=null,u.B=null,fo(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function fo(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(cc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function KC(u){let B="";return cs(u,function(f,m){B+=m,B+=":",B+=f,B+=`\r
`}),B}function TB(u,B,f){e:{for(m in f){var m=!1;break e}m=!0}m||(f=KC(f),typeof u=="string"?f!=null&&io(f):qe(u,B,f))}function Je(u){Ke.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Je,Ke);var YT=/^https?$/i,XT=["POST","PUT"];r=Je.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():bC.g(),this.g.onreadystatechange=p(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(U){$C(this,U);return}if(u=f||"",f=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var F in m)f.set(F,m[F]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let U of m.keys())f.set(U,m.get(U));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(f.keys()).find(U=>U.toLowerCase()=="content-type"),F=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(XT,B,void 0)>=0)||m||F||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[U,ne]of f)this.g.setRequestHeader(U,ne);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(U){$C(this,U)}};function $C(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,JC(u),lc(u)}function JC(u){u.A||(u.A=!0,ye(u,"complete"),ye(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,ye(this,"complete"),ye(this,"abort"),lc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),lc(this,!0)),Je.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?zC(this):this.Xa())},r.Xa=function(){zC(this)};function zC(u){if(u.h&&typeof i<"u"){if(u.v&&_r(u)==4)setTimeout(u.Ca.bind(u),0);else if(ye(u,"readystatechange"),_r(u)==4){u.h=!1;try{let U=u.ca();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var m;if(m=U===0){let ne=String(u.D).match(LC)[1]||null;!ne&&a.self&&a.self.location&&(ne=a.self.location.protocol.slice(0,-1)),m=!YT.test(ne?ne.toLowerCase():"")}f=m}if(f)ye(u,"complete"),ye(u,"success");else{u.o=6;try{var F=_r(u)>2?u.g.statusText:""}catch{F=""}u.l=F+" ["+u.ca()+"]",JC(u)}}finally{lc(u)}}}}function lc(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||ye(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function _r(u){return u.g?u.g.readyState:0}r.ca=function(){try{return _r(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),w(B)}};function WC(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function ZT(u){let B={};u=(u.g&&_r(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<u.length;m++){if(T(u[m]))continue;var f=LT(u[m]);let F=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let U=B[F]||[];B[F]=U,U.push(f)}Za(B,function(m){return m.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function po(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function QC(u){this.za=0,this.i=[],this.j=new so,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=po("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=po("baseRetryDelayMs",5e3,u),this.Za=po("retryDelaySeedMs",1e4,u),this.Ta=po("forwardChannelMaxRetries",2,u),this.va=po("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new NC(u&&u.concurrentRequestLimit),this.Ba=new QT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=QC.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,m){xt(0),this.W=u,this.H=B||{},f&&m!==void 0&&(this.H.OSID=f,this.H.OAID=m),this.F=this.X,this.J=iE(this,null,this.W),Bc(this)};function bB(u){if(YC(u),u.I==3){var B=u.V++,f=Dn(u.J);if(qe(f,"SID",u.M),qe(f,"RID",B),qe(f,"TYPE","terminate"),go(u,f),B=new mr(u,u.j,B),B.M=2,B.A=oc(Dn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=aE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),ac(B)}sE(u)}function hc(u){u.g&&(vB(u),u.g.cancel(),u.g=null)}function YC(u){hc(u),u.v&&(a.clearTimeout(u.v),u.v=null),dc(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function Bc(u){if(!OC(u.h)&&!u.m){u.m=!0;var B=u.Ea;Ce||y(),fe||(Ce(),fe=!0),A.add(B,u),u.D=0}}function eb(u,B){return kC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=ro(l(u.Ea,u,B),rE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let F=new mr(this,this.j,u),U=this.o;if(this.U&&(U?(U=eo(U),Si(U,this.U)):U=this.U),this.u!==null||this.R||(F.J=U,U=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var m=this.i[f];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(B+=m,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=ZC(this,F,B),f=Dn(this.J),qe(f,"RID",u),qe(f,"CVER",22),this.G&&qe(f,"X-HTTP-Session-Id",this.G),go(this,f),U&&(this.R?B="headers="+io(KC(U))+"&"+B:this.u&&TB(f,this.u,U)),DB(this.h,F),this.Ra&&qe(f,"TYPE","init"),this.S?(qe(f,"$req",B),qe(f,"SID","null"),F.U=!0,EB(F,f,null)):EB(F,f,B),this.I=2}}else this.I==3&&(u?XC(this,u):this.i.length==0||OC(this.h)||XC(this))};function XC(u,B){var f;B?f=B.l:f=u.V++;let m=Dn(u.J);qe(m,"SID",u.M),qe(m,"RID",f),qe(m,"AID",u.K),go(u,m),u.u&&u.o&&TB(m,u.u,u.o),f=new mr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=ZC(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),DB(u.h,f),EB(f,m,B)}function go(u,B){u.H&&cs(u.H,function(f,m){qe(B,m,f)}),u.l&&cs({},function(f,m){qe(B,m,f)})}function ZC(u,B,f){f=Math.min(u.i.length,f);let m=u.l?l(u.l.Ka,u.l,u):null;e:{var F=u.i;let Ie=-1;for(;;){let it=["count="+f];Ie==-1?f>0?(Ie=F[0].g,it.push("ofs="+Ie)):Ie=0:it.push("ofs="+Ie);let Me=!0;for(let Bt=0;Bt<f;Bt++){var U=F[Bt].g;let In=F[Bt].map;if(U-=Ie,U<0)Ie=Math.max(0,F[Bt].g-100),Me=!1;else try{U="req"+U+"_"||"";try{var ne=In instanceof Map?In:Object.entries(In);for(let[gs,yr]of ne){let wr=yr;o(yr)&&(wr=P(yr)),it.push(U+gs+"="+encodeURIComponent(wr))}}catch(gs){throw it.push(U+"type="+encodeURIComponent("_badmap")),gs}}catch{m&&m(In)}}if(Me){ne=it.join("&");break e}}ne=void 0}return u=u.i.splice(0,f),B.G=u,ne}function eE(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;Ce||y(),fe||(Ce(),fe=!0),A.add(B,u),u.A=0}}function AB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=ro(l(u.Da,u),rE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,tE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=ro(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,xt(10),hc(this),tE(this))};function vB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function tE(u){u.g=new mr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=Dn(u.na);qe(B,"RID","rpc"),qe(B,"SID",u.M),qe(B,"AID",u.K),qe(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&qe(B,"TO",u.ia),qe(B,"TYPE","xmlhttp"),go(u,B),u.u&&u.o&&TB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=oc(Dn(B)),f.u=null,f.R=!0,SC(f,u)}r.Va=function(){this.C!=null&&(this.C=null,hc(this),AB(this),xt(19))};function dc(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function nE(u,B){var f=null;if(u.g==B){dc(u),vB(u),u.g=null;var m=2}else if(wB(u.h,B))f=B.G,xC(u.h,B),m=1;else return;if(u.I!=0){if(B.o)if(m==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var F=u.D;m=Ae(),ye(m,new IC(m,f)),Bc(u)}else eE(u);else if(F=B.m,F==3||F==0&&B.X>0||!(m==1&&eb(u,B)||m==2&&AB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),F){case 1:ps(u,5);break;case 4:ps(u,10);break;case 3:ps(u,6);break;default:ps(u,2)}}}function rE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function ps(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),m=u.Ua;let F=!m;m=new Cr(m||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||oo(m,"https"),oc(m),F?zT(m.toString(),f):WT(m.toString(),f)}else xt(2);u.I=0,u.l&&u.l.pa(B),sE(u),YC(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),xt(2)):(this.j.info("Failed to ping google.com"),xt(1))};function sE(u){if(u.I=0,u.ja=[],u.l){let B=FC(u.h);(B.length!=0||u.i.length!=0)&&(g(u.ja,B),g(u.ja,u.i),u.h.i.length=0,E(u.i),u.i.length=0),u.l.oa()}}function iE(u,B,f){var m=f instanceof Cr?Dn(f):new Cr(f);if(m.g!="")B&&(m.g=B+"."+m.g),uo(m,m.u);else{var F=a.location;m=F.protocol,B=B?B+"."+F.hostname:F.hostname,F=+F.port;let U=new Cr(null);m&&oo(U,m),B&&(U.g=B),F&&uo(U,F),f&&(U.h=f),m=U}return f=u.G,B=u.wa,f&&B&&qe(m,f,B),qe(m,"VER",u.ka),go(u,m),m}function aE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new Je(new uc({ab:f})):new Je(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function oE(){}r=oE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function fc(){}fc.prototype.g=function(u,B){return new $t(u,B)};function $t(u,B){Ke.call(this),this.g=new QC(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!T(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!T(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new ki(this)}d($t,Ke),$t.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},$t.prototype.close=function(){bB(this.g)},$t.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=P(u),u=f);B.i.push(new GT(B.Ya++,u)),B.I==3&&Bc(B)},$t.prototype.N=function(){this.g.l=null,delete this.j,bB(this.g),delete this.g,$t.Z.N.call(this)};function uE(u){ie.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(uE,ie);function cE(){oe.call(this),this.status=1}d(cE,oe);function ki(u){this.g=u}d(ki,oE),ki.prototype.ra=function(){ye(this.g,"a")},ki.prototype.qa=function(u){ye(this.g,new uE(u))},ki.prototype.pa=function(u){ye(this.g,new cE)},ki.prototype.oa=function(){ye(this.g,"b")},fc.prototype.createWebChannel=fc.prototype.g,$t.prototype.send=$t.prototype.o,$t.prototype.open=$t.prototype.m,$t.prototype.close=$t.prototype.close,Ud=Xn.createWebChannelTransport=function(){return new fc},Gd=Xn.getStatEventTarget=function(){return Ae()},Md=Xn.Event=ce,rl=Xn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ic.NO_ERROR=0,ic.TIMEOUT=8,ic.HTTP_ERROR=6,Go=Xn.ErrorCode=ic,TC.COMPLETE="complete",Vd=Xn.EventType=TC,z.EventType=_e,_e.OPEN="a",_e.CLOSE="b",_e.ERROR="c",_e.MESSAGE="d",Ke.prototype.listen=Ke.prototype.J,qi=Xn.WebChannel=z,mv=Xn.FetchXmlHttpFactory=uc,Je.prototype.listenOnce=Je.prototype.K,Je.prototype.getLastError=Je.prototype.Ha,Je.prototype.getLastErrorCode=Je.prototype.ya,Je.prototype.getStatus=Je.prototype.ca,Je.prototype.getResponseJson=Je.prototype.La,Je.prototype.getResponseText=Je.prototype.la,Je.prototype.send=Je.prototype.ea,Je.prototype.setWithCredentials=Je.prototype.Fa,Ld=Xn.XhrIo=Je}).apply(typeof nl<"u"?nl:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var q=class Ss{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Ss.CLASS_NL|Ss.DOT_NL;static PERL=Ss.CLASS_NL|Ss.ONE_LINE|Ss.PERL_X|Ss.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},wt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},qo=128,Jd=new Int32Array(qo),zd=new Int32Array(qo),sl=65535;for(let r=0;r<qo;r++)r>=97&&r<=122?Jd[r]=r-32:Jd[r]=r,r>=65&&r<=90?zd[r]=r+32:zd[r]=r;var K=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<qo)return Jd[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>sl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>sl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<qo)return zd[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>sl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>sl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},C=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},Cv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Ty=new Uint8Array(256);for(let r=0;r<64;r++)Ty[Cv.charCodeAt(r)]=r;var by=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Ty[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},_=(r,e)=>{let t=by(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},Ev=r=>{let e=by(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},il=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Ft=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=Ev("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new C(_("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new il({C:()=>new C(_("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(_("AfgDgB",!0)),Cf:()=>new C(_("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(_("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(_("gg2B--B",!0)),L:()=>new C(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(_("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(_("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(_("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(_("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(_("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(_("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(_("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(_("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(_("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(_("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(_("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(_("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(_("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(_("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(_("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(_("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(_("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(_("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(_("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(_("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(_("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(_("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(_("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(_("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(_("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(_("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(_("ohIA",!0)),Zp:()=>new C(_("phIA",!0)),Zs:()=>new C(_("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(_("wBJIFbF",!0)),Alphabetic:()=>new C(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(_("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(_("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(_("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(_("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(_("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(_("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(_("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(_("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(_("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(_("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(_("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(_("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new il({Adlam:()=>new C(_("go6DrCFJFB",!0)),Ahom:()=>new C(_("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(_("ggxCmS",!0)),Arabic:()=>new C(_("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(_("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(_("g4iC1BEG",!0)),Balinese:()=>new C(_("g4GsCCxB",!0)),Bamum:()=>new C(_("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(_("w26CdDF",!0)),Batak:()=>new C(_("g+GzBJD",!0)),Bengali:()=>new C(_("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(_("g17CYDY",!0)),Bhaiksuki:()=>new C(_("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(_("qXB6wLqBxDf",!0)),Brahmi:()=>new C(_("ggkCtCFjBKA",!0)),Braille:()=>new C(_("ggK-H",!0)),Buginese:()=>new C(_("gwGbDB",!0)),Buhid:()=>new C(_("g6FT",!0)),Canadian_Aboriginal:()=>new C(_("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(_("g1gCwB",!0)),Caucasian_Albanian:()=>new C(_("wphCzBMA",!0)),Chakma:()=>new C(_("gokC0BCR",!0)),Cham:()=>new C(_("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(_("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(_("w9jCb",!0)),Common:()=>new C(_("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(_("ifNxkKzDGG",!0)),Cuneiform:()=>new C(_("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(_("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(_("w8rCiD",!0)),Cyrillic:()=>new C(_("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(_("gghCvC",!0)),Devanagari:()=>new C(_("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(_("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(_("ggmC7B",!0)),Duployan:()=>new C(_("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(_("ggsC1iBL68D",!0)),Elbasan:()=>new C(_("gohCnB",!0)),Elymaic:()=>new C(_("g-jCW",!0)),Ethiopic:()=>new C(_("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(_("gqjClBEcJB",!0)),Georgian:()=>new C(_("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(_("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(_("w5gCa",!0)),Grantha:()=>new C(_("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(_("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(_("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(_("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(_("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(_("go4C5B",!0)),Han:()=>new C(_("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(_("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(_("gojCnBJJ",!0)),Hanunoo:()=>new C(_("g5FU",!0)),Hatran:()=>new C(_("gniCSCBGE",!0)),Hebrew:()=>new C(_("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(_("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(_("giiCVCI",!0)),Inherited:()=>new C(_("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(_("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(_("g6iCVDH",!0)),Javanese:()=>new C(_("gsqBtCDJFB",!0)),Kaithi:()=>new C(_("gkkCiCLA",!0)),Kannada:()=>new C(_("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(_("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(_("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(_("goqBtBCA",!0)),Kharoshthi:()=>new C(_("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(_("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(_("g8F9CDJHJnPf",!0)),Khojki:()=>new C(_("gwkCRCuB",!0)),Khudawadi:()=>new C(_("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(_("gq7C5B",!0)),Lao:()=>new C(_("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(_("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(_("ggH3BEOEC",!0)),Limbu:()=>new C(_("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(_("gwhC2JKVLH",!0)),Linear_B:()=>new C(_("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(_("wmpBvBx1eA",!0)),Lycian:()=>new C(_("g0gCc",!0)),Lydian:()=>new C(_("gpiCZGA",!0)),Mahajani:()=>new C(_("wqkCmB",!0)),Makasar:()=>new C(_("g3nCY",!0)),Malayalam:()=>new C(_("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(_("giCbDA",!0)),Manichaean:()=>new C(_("g2iCmBFL",!0)),Marchen:()=>new C(_("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(_("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(_("gy7C6C",!0)),Meetei_Mayek:()=>new C(_("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(_("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(_("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(_("gsiCf",!0)),Miao:()=>new C(_("g47CqCF4BIQ",!0)),Modi:()=>new C(_("gwlCkCMJ",!0)),Mongolian:()=>new C(_("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(_("gy6CeCJFB",!0)),Multani:()=>new C(_("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(_("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(_("gkiCeJI",!0)),Nag_Mundari:()=>new C(_("wm5DpB",!0)),Nandinagari:()=>new C(_("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(_("gsGrBFZHKEB",!0)),Newa:()=>new C(_("gglC7CCE",!0)),Nko:()=>new C(_("g+B6BDC",!0)),Nushu:()=>new C(_("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(_("go4DsBENDJFB",!0)),Ogham:()=>new C(_("g0Fc",!0)),Ol_Chiki:()=>new C(_("wiHvB",!0)),Ol_Onal:()=>new C(_("wu5DqBFA",!0)),Old_Hungarian:()=>new C(_("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(_("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(_("g0iCf",!0)),Old_Permic:()=>new C(_("w6gCqB",!0)),Old_Persian:()=>new C(_("g9gCjBFN",!0)),Old_Sogdian:()=>new C(_("g4jCnB",!0)),Old_South_Arabian:()=>new C(_("gziCf",!0)),Old_Turkic:()=>new C(_("ggjCoC",!0)),Old_Uyghur:()=>new C(_("w7jCZ",!0)),Oriya:()=>new C(_("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(_("wlhCjBFjB",!0)),Osmanya:()=>new C(_("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(_("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(_("gjiCf",!0)),Pau_Cin_Hau:()=>new C(_("g2mC4B",!0)),Phags_Pa:()=>new C(_("giqB3B",!0)),Phoenician:()=>new C(_("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(_("g8iCRIDNG",!0)),Rejang:()=>new C(_("wpqBjBMA",!0)),Runic:()=>new C(_("g1FqCEK",!0)),Samaritan:()=>new C(_("ggCtBDO",!0)),Saurashtra:()=>new C(_("gkqBlCJL",!0)),Sharada:()=>new C(_("gskC-ChsCH",!0)),Shavian:()=>new C(_("wihCvB",!0)),Siddham:()=>new C(_("gslC1BDlB",!0)),Sidetic:()=>new C(_("gqiCZ",!0)),SignWriting:()=>new C(_("gg2DrUQECO",!0)),Sinhala:()=>new C(_("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(_("w5jCpB",!0)),Sora_Sompeng:()=>new C(_("wmkCYIJ",!0)),Soyombo:()=>new C(_("wymCyC",!0)),Sundanese:()=>new C(_("g8G-BhIH",!0)),Sunuwar:()=>new C(_("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(_("ggqBsB",!0)),Syriac:()=>new C(_("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(_("g4FVKA",!0)),Tagbanwa:()=>new C(_("g7FMCCCB",!0)),Tai_Le:()=>new C(_("wqGdDE",!0)),Tai_Tham:()=>new C(_("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(_("g0qBiCZE",!0)),Tai_Yo:()=>new C(_("g25DeCVJB",!0)),Takri:()=>new C(_("g0lC5BHJ",!0)),Tamil:()=>new C(_("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(_("wz6CuCCJ",!0)),Tangut:()=>new C(_("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(_("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(_("g8BxB",!0)),Thai:()=>new C(_("hwD5BGb",!0)),Tibetan:()=>new C(_("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(_("wpL3BIBPA",!0)),Tirhuta:()=>new C(_("gklCnCJJ",!0)),Todhri:()=>new C(_("guhCzB",!0)),Tolong_Siki:()=>new C(_("wtnCrBFJ",!0)),Toto:()=>new C(_("w04De",!0)),Tulu_Tigalari:()=>new C(_("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(_("g8gCdCA",!0)),Unknown:()=>new C(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(_("gopBrJ",!0)),Vithkuqi:()=>new C(_("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(_("g24D5BGA",!0)),Warang_Citi:()=>new C(_("glmCyCNA",!0)),Yezidi:()=>new C(_("g0jCpBCCDB",!0)),Yi:()=>new C(_("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(_("gwmCnC",!0))});static FOLD_CATEGORIES=new il({L:()=>new C(_("laA",!0)),LC:()=>new C(_("laA",!0)),Ll:()=>new C(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(_("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(_("5cgBgBlgHAB",!1)),Mn:()=>new C(_("5cgBgBlgHAB",!1)),Emoji:()=>new C(_("8mJA",!0)),Extended_Pictographic:()=>new C(_("8mJA",!0)),Lowercase:()=>new C(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(_("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new il({Common:()=>new C(_("8cgBgB",!1)),Greek:()=>new C(_("1FwUwU",!1)),Inherited:()=>new C(_("5cgBgBlgHAB",!1))})},Hd=null,re=class pt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===pt.RUNE_ERROR||e>=pt.MIN_HIGH_SURROGATE&&e<=pt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=pt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&pt.is32(e,t)}static isPrint(e){return e<=pt.MAX_LATIN1?e>=32&&e<pt.MAX_ASCII||e>=161&&e!==173:pt.is(Ft.Print,e)}static simpleFold(e){if(Ft.CASE_ORBIT.has(e))return Ft.CASE_ORBIT.get(e);if(e<=pt.MAX_ASCII){let t=K.toLowerCase(e);return t!==e?t:K.toUpperCase(e)}return e}static foldOrbits(){if(Hd===null){let e=Array.from(Ft.CASE_ORBIT.keys());for(let i=0;i<=pt.MAX_ASCII;i++)Ft.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>pt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=pt.simpleFold(t[i]);a!==t[i];a=pt.simpleFold(a))s.push(a)}n[t.length]=s.length,Hd={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return Hd}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=pt.MAX_ASCII&&t<=pt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=pt.simpleFold(e);n!==e;n=pt.simpleFold(n))if(n===t)return!0;return!1}},Ko=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Oe=class extends Ko{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Ho=class extends Ko{constructor(r){super(r),this.name="RE2JSCompileException"}},Ut=class extends Ko{constructor(r){super(r),this.name="RE2JSGroupException"}},Ay=class extends Ko{constructor(r){super(r),this.name="RE2JSFlagsException"}},hl=class extends Ko{constructor(r){super(r),this.name="RE2JSInternalException"}},Zd=256,vy=new Uint8Array(Zd);for(let r=0;r<Zd;r++)vy[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var jd=null,qd=null,$=class Pe{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Pe.typeName(e)}static checkPattern(e){if(!Pe.isString(e))throw new TypeError(`The pattern must be a string, not ${Pe.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Pe.checkInput(e),!Pe.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Pe.isString(e)&&!Pe.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Pe.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Pe.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Pe.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Pe.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Pe.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Pe.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Pe.isString(e))throw new TypeError(`${t} must be a string, not ${Pe.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Pe.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Pe.typeName(e)}`)}static checkFlags(e){let t=wt.MULTILINE|wt.DOTALL|wt.CASE_INSENSITIVE|wt.DISABLE_UNICODE_GROUPS|wt.LONGEST_MATCH|wt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new Ay("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return K.CODES[0]<=e&&e<=K.CODES[9]||K.CODES.a<=e&&e<=K.CODES.z||K.CODES.A<=e&&e<=K.CODES.Z}static unhex(e){return K.CODES[0]<=e&&e<=K.CODES[9]?e-K.CODES[0]:K.CODES.a<=e&&e<=K.CODES.f?e-K.CODES.a+10:K.CODES.A<=e&&e<=K.CODES.F?e-K.CODES.A+10:-1}static escapeRune(e){let t="";if(re.isPrint(e))Pe.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case K.CODES['"']:t+='\\"';break;case K.CODES["\\"]:t+="\\\\";break;case K.CODES["	"]:t+="\\t";break;case K.CODES[`
`]:t+="\\n";break;case K.CODES["\r"]:t+="\\r";break;case K.CODES["\b"]:t+="\\b";break;case K.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>re.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Zd?vy[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Pe.EMPTY_BEGIN_TEXT|Pe.EMPTY_BEGIN_LINE),e===10&&(n|=Pe.EMPTY_BEGIN_LINE),t<0&&(n|=Pe.EMPTY_END_TEXT|Pe.EMPTY_END_LINE),t===10&&(n|=Pe.EMPTY_END_LINE),Pe.isWordRune(e)!==Pe.isWordRune(t)?n|=Pe.EMPTY_WORD_BOUNDARY:n|=Pe.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Pe.checkString(e,"The text to quote"),Pe.toText(e).split("").map(t=>Pe.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>re.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return jd||(jd=new TextEncoder),jd.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===re.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===re.MIN_LOW_SURROGATE?(i=re.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){qd||(qd=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return qd.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-re.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(re.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(re.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Sy=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},ks=class Wd{static Encoding=Sy(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Wd.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Wd.Encoding.UTF_16}},z_=class extends ks{constructor(r=null){super(),this.given=r,this.bytes=$.toBytes(r),this.bytes!==null&&$.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return ks.Encoding.UTF_8}asCharSequence(){return $.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},_v=class extends ks{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return ks.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return $.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Os=class{static utf16(r){return $.checkStringInput(r),new _v($.toText(r))}static utf8(r){return $.checkInput(r),$.isByteArray(r)?new z_(r):new z_($.stringToUtf8ByteArray($.toText(r)))}},Lt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},yv=class Ki extends Lt{static RUNE_ERROR_STEP=re.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),$.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Lt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Ki.RUNE_ERROR_STEP;if(e+n>this.end)return Ki.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return Ki.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return Ki.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Ki.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:re.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:re.RUNE_ERROR}return $.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},wv=class extends Lt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Lt.EOF();let e=this.charSequence.charCodeAt(r);if(e<re.MIN_HIGH_SURROGATE||e>re.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=re.MIN_LOW_SURROGATE&&t<=re.MAX_LOW_SURROGATE?(e-re.MIN_HIGH_SURROGATE)*1024+(t-re.MIN_LOW_SURROGATE)+re.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return $.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},xe=class{static fromUTF8(r,e=0,t=r.length,n=t){return new yv($.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return $.checkStringInput(r),r=$.toText(r),t=t??r.length,new wv(r,e,t,n??t)}},W_=class Ry{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return $.checkString(e,"The text to quote"),e=$.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===K.CODES["\\"]||s===K.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===K.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof ks?this.resetMatcherInput(t):$.isByteArray(t)?this.resetMatcherInput(Os.utf8(t)):this.resetMatcherInput(Os.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=q.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof ks||($.isByteArray(e)?e=Os.utf8(e):e=Os.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if($.isString(e)){e=$.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ut(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if($.isString(e)){e=$.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ut(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if($.isString(e)){e=$.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Ut(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Ut("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Ut(`Group index out of bounds: ${$.describe(e)}`);if(!this.hasMatch)throw new Ut("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Ut("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,q.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,q.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Ut(`start index out of bounds: ${$.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?xe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):xe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,q.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?$.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&($.checkString(e,"The replacement"),e=$.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===K.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Ut("character to be escaped is missing");n=i,i++;continue}if(a===K.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Ut("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(K.CODES[0]<=o&&o<=K.CODES[9]){let c=o-K.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<K.CODES[0]||d>K.CODES[9]||c*10+d-K.CODES[0]>this.patternGroupCount)break;c=c*10+d-K.CODES[0]}if(c>this.patternGroupCount)throw new Ut(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===K.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==K.CODES["}"];)c++;if(c>=s)throw new Ut("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new Ut("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===K.CODES.$)s+="$",i+=2;else if(c===K.CODES["&"])s+=this.group(0),i+=2;else if(c===K.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===K.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let p=this.group(h);p!==null&&(s+=p)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===K.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){$.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":$.toText(e),o=null;if(i){if(this.groupCount()>=Ry.MAX_REPLACER_ARGS)throw new Ut("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},M=class gt{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return gt.RUNE<=e&&e<=gt.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=$.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?re.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?re.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case gt.ALT:return`alt -> ${this.out}, ${this.arg}`;case gt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case gt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case gt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case gt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case gt.FAIL:return"fail";case gt.NOP:return`nop -> ${this.out}`;case gt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case gt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case gt.RUNE:return this.runes===null?"rune <null>":["rune ",gt.escapeRunes(this.runes),(this.arg&q.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case gt.RUNE1:return`rune1 ${gt.escapeRunes(this.runes)} -> ${this.out}`;case gt.RUNE_ANY:return`any -> ${this.out}`;case gt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},Q_=class Py{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Py.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Dv=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Ny=class Qd{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new Qd;return t.prog=e.prog,t.re2=e,t.q0=new Q_(t.prog.numInst()),t.q1=new Q_(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?$.emptyInts():$.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===$.EMPTY_ALL||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,p=this.q1,E=e.step(c),g=E>>3,O=E&7,V=-1,W=0;E!==Lt.EOF()&&(E=e.step(c+O),V=E>>3,W=E&7);let ee=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,ee):this.spawnLookbehinds(d,c,ee));;){if(d.mainThreads===0){if((i&$.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==q.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&V!==this.re2.prefixRune&&e.canCheckPrefix()){let Ce=e.index(this.re2,c);if(Ce<0)break;c+=Ce,E=e.step(c),g=E>>3,O=E&7,E=e.step(c+O),V=E>>3,W=E&7,ee=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===q.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,ee)));let Y=c+O;if(ee=e.context(Y),this.step(d,p,c,Y,g,ee,n,c===e.endPos()),O===0||this.ncap===0&&this.matched)break;c+=O,g=V,O=W,g!==-1&&(E=e.step(c+O),V=E>>3,W=E&7);let de=d;d=p,p=de}return d.clear(),p.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===$.EMPTY_ALL)return[];if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,p=-1,E=0;l!==Lt.EOF()&&(l=e.step(i+d),p=l>>3,E=l&7);let g=i===0?$.emptyOpContext(-1,h):e.context(i),O=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((s&$.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&i!==0));){(i===0||n===q.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let V=i+d;g=e.context(V);for(let ee=0;ee<o.size;ee++){let Y=o.densePcs[ee],de=this.prog.inst[Y];if(de.op!==M.MATCH&&!M.isRuneOp(de.op))continue;let Ce=o.threadOf[ee]*this.ncap,fe=!1;switch(de.op){case M.MATCH:if(n===q.ANCHOR_BOTH&&i!==e.endPos())break;O.add(de.arg);break;case M.RUNE:fe=de.matchRune(h);break;case M.RUNE1:fe=h===de.runes[0];break;case M.RUNE_ANY:fe=!0;break;case M.RUNE_ANY_NOT_NL:fe=h!==10;break;default:continue}fe&&this.add(c,de.out,V,o.denseCaps,Ce,g)}if(o.clear(),d===0)break;i+=d,h=p,d=E,h!==-1&&(l=e.step(i+d),p=l>>3,E=l&7);let W=o;o=c,c=W}return c.clear(),Array.from(O).sort((V,W)=>V-W)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],p=this.prog.inst[d];if(p.op!==M.MATCH&&!M.isRuneOp(p.op))continue;let E=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[E])continue;let g=!1;switch(p.op){case M.MATCH:if(o===q.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[E+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,E)),l||(e.size=0),this.matched=!0;break;case M.RUNE:g=p.matchRune(i);break;case M.RUNE1:g=i===p.runes[0];break;case M.RUNE_ANY:g=!0;break;case M.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,p.out,s,e.denseCaps,E,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&M.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>Qd.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case M.FAIL:t=0;break;case M.ALT:case M.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case M.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case M.NOP:t=d.out;break;case M.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case M.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case M.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case M.MATCH:case M.RUNE:case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let p=e.threads*this.ncap;e.threadOf[h]=e.threads++,p+this.ncap>e.denseCaps.length&&e.growCaps(p+this.ncap),this.copyCaps(e.denseCaps,p,s,i)}t=0;break;default:throw new hl("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},Iv=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},Y_=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},X_=(r,e,t,n)=>r.flag===t&&Y_(r.nfaStates,e)&&Y_(r.matchIDs,n),Kd=[],Uo=-1,al=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&ef.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},ef=class mt{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===M.LB_WRITE||s===M.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case M.RUNE:case M.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&q.FOLD_CASE)!==0)for(let a=re.simpleFold(i.runes[0]);a!==i.runes[0];a=re.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case M.RUNE_ANY_NOT_NL:t(10,10);break;case M.EMPTY_WIDTH:(i.arg&($.EMPTY_BEGIN_LINE|$.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&($.EMPTY_WORD_BOUNDARY|$.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(re.MAX_LATIN1+1);for(let s=0;s<=re.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=re.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case M.ALT:case M.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case M.NOP:case M.CAPTURE:s.push(o.out);break;case M.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=Iv(e,t,n),i=this.stateCache.get(s);if(i instanceof al){if(X_(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(X_(i[c],e,t,n))return i[c]}let a=mt.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new al(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof al?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:mt.ARRAY_OVERHEAD+mt.ELEMENT_SIZE*t.length;return mt.STATE_OVERHEAD+mt.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof al?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&mt.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=mt.FLAG_MATCH),i|=s.needflags<<mt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=mt.TABLE_OVERHEAD+mt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===q.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===q.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let ee=i[t];if(ee!==null)return ee}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>mt.FLAG_NEED_SHIFT,o=e.flag&mt.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=$.EMPTY_END_LINE,l|=$.EMPTY_BEGIN_LINE),n===Uo&&(c|=$.EMPTY_END_LINE|$.EMPTY_END_TEXT);let h=(e.flag&mt.FLAG_LAST_WORD)!==0,d=n!==Uo&&$.isWordRune(n);c|=d===h?$.EMPTY_NO_WORD_BOUNDARY:$.EMPTY_WORD_BOUNDARY;let p=e.nfaStates;(c&~o&a)!==0&&(p=this.closure(p,c).pcs);let E=[],g=!1,O=Kd;for(let ee=0;ee<p.length;ee++){let Y=this.prog.getInst(p[ee]);Y.op===M.MATCH?(g||(g=!0,O=[]),O.push(Y.arg)):n!==Uo&&M.isRuneOp(Y.op)&&Y.matchRune(n)&&E.push(Y.out)}O.length>1&&O.sort((ee,Y)=>ee-Y),s===q.UNANCHORED&&n!==Uo&&E.push(this.prog.start);let V=l;g&&(V|=mt.FLAG_MATCH),d&&(V|=mt.FLAG_LAST_WORD);let W=this.makeState(E,V,O);return W===null?null:(i[t]=W,W)}start(e,t){let n=e.context(t),s;if((n&$.EMPTY_BEGIN_TEXT)!==0)s=$.EMPTY_BEGIN_TEXT|$.EMPTY_BEGIN_LINE;else if((n&$.EMPTY_BEGIN_LINE)!==0)s=$.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&$.isWordRune(a>>3);s=(n&$.EMPTY_WORD_BOUNDARY)!==0!==o?mt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Kd),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Kd),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<mt.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===q.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),p=d>>3,E=d&7;if(E===0)break;let g=p<=re.MAX_LATIN1?o[p]:this.runeClass(p),O=c&&s.next!==null?s.next[g]:null;if(O===null&&(O=this.stepOrReset(s,g,p,n,h,l),O===null))return null;if(s=O,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=E}return s=this.stepOrReset(s,this.numClasses,Uo,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==q.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==q.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Tv=32,bv=500,$d=256,Av=262144,vv=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array($d),this.jobArg=new Uint8Array($d),this.jobPos=new Int32Array($d),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Tv-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==M.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case M.FAIL:break;case M.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case M.ALT_MATCH:{let d=r.prog.getInst(h.out);if(M.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case M.RUNE:{let d=e.step(c);if(d===Lt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case M.RUNE1:{let d=e.step(c);if(d===Lt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case M.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===Lt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case M.RUNE_ANY:{let d=e.step(c);if(d===Lt.EOF())break;c+=d&7,a=h.out;continue}case M.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case M.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case M.NOP:a=h.out;continue;case M.MATCH:{if(s===q.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case M.LB_WRITE:case M.LB_CHECK:throw new hl("Backtracker cannot evaluate Lookbehind instructions");default:throw new hl("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},ol=[],ul=class Oy{static shouldBacktrack(e){return e.numInst()<=bv}static maxBitStateLen(e){return Oy.shouldBacktrack(e)?Math.floor(Av/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===$.EMPTY_ALL||(s===q.ANCHOR_START||s===q.ANCHOR_BOTH)&&n!==0||(a&$.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=ol.length>0?ol.pop():new vv,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&$.EMPTY_BEGIN_TEXT)!==0||s!==q.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let E=t.index(e,n);if(E<0)break;n+=E}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let p=t.step(n);d=p===Lt.EOF()?0:p&7}}if(!l)return ol.push(o),null;let h=i===0?[]:$.toArray(o.matchcap.subarray(0,i));return ol.push(o),h}},Z_=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},Sv=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,p=E=>{let g=E?r:e,O=E?a:o,V=E?t:n;return d>0&&g[O]<=c[d]?!1:(c.push(g[O],g[O+1]),E?a+=2:o+=2,d+=2,l.push(V),!0)};for(;a<s||o<i;)if(o>=i?h=p(!0):a>=s||e[o]<r[a]?h=p(!1):h=p(!0),!h)return null;return{merged:c,next:l}},Rv=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new M(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},Pv=r=>{let e=new Rv(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==M.ALT&&n.op!==M.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==M.ALT&&a.op!==M.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==M.ALT&&a.op!==M.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===M.ALT||o.op===M.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Nv=r=>{let e=new Z_(r.inst.length),t=new Z_(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=Yd.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case M.ALT:case M.ALT_MATCH:{let d=s[h.out],p=s[h.arg];if(d&&p)return!1;if(p){let V=h.out;h.out=h.arg,h.arg=V;let W=d;d=p,p=W}d&&(s[l]=!0,h.op=M.ALT_MATCH);let E=n[h.out]||[],g=n[h.arg]||[];if(!a(E.length+g.length))return!1;let O=Sv(E,g,h.out,h.arg);if(!O)return!1;n[l]=new Int32Array(O.merged),h.next=new Uint32Array(O.next);break}case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case M.MATCH:case M.FAIL:s[l]=h.op===M.MATCH;break;case M.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&q.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=re.simpleFold(p);E!==p;E=re.simpleFold(E))d.push(E,E);if(d.sort((E,g)=>E-g),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let p=0;p<h.runes.length;p++)d.push(h.runes[p])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&q.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=re.simpleFold(p);E!==p;E=re.simpleFold(E))d.push(E,E);d.sort((E,g)=>E-g)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,re.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case M.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,re.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let p=h.length-1,E=h[p],g=r.inst[E];if(d[p]===0){if(t.contains(E)){h.pop(),d.pop();continue}t.insert(E)}let O=0;switch(g.op){case M.ALT:case M.ALT_MATCH:O=2;break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:O=1}if(d[p]<O){h.push(d[p]===0?g.out:g.arg),d[p]++,d.push(0);continue}if(h.pop(),d.pop(),!o(E))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},Ov=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:case M.RUNE:break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:case M.MATCH:case M.FAIL:r.inst[t].next=null;break;case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Yd=class Xd{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=Xd.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==M.EMPTY_WIDTH||(t.arg&$.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===M.ALT||e.inst[i].op===M.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case M.ALT:case M.ALT_MATCH:if(o===M.MATCH||e.inst[a.arg].op===M.MATCH)return null;break;case M.EMPTY_WIDTH:if(o===M.MATCH){if((a.arg&$.EMPTY_END_TEXT)===$.EMPTY_END_TEXT)continue;return null}break;default:if(o===M.MATCH&&n)return null}}let s=Pv(e);return s=Nv(s),s!==null&&Ov(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===M.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,p=Lt.EOF(),E=-1,g=0;l!==Lt.EOF()&&(p=t.step(n+d),p!==Lt.EOF()&&(E=p>>3,g=p&7));let O=t.context(n),V=a.start,W;for(;;){switch(W=a.inst[V],V=W.out,W.op){case M.MATCH:return s===q.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:$.toArray(o));case M.RUNE:if(!W.matchRune(h))return null;break;case M.RUNE1:if(h!==W.runes[0])return null;break;case M.RUNE_ANY:break;case M.RUNE_ANY_NOT_NL:if(h===10)return null;break;case M.ALT:case M.ALT_MATCH:V=Xd.next(W,h);continue;case M.FAIL:return null;case M.NOP:continue;case M.EMPTY_WIDTH:if((W.arg&~O)!==0)return null;continue;case M.CAPTURE:W.arg<o.length&&(o[W.arg]=n);continue;default:throw new hl("bad inst")}if(d===0)break;n+=d,O=E===-1?t.context(n):$.emptyOpContext(h,E),h=E,d=g,h!==-1&&(p=t.step(n+d),p!==Lt.EOF()?(E=p>>3,g=p&7):(E=-1,g=0))}return c?i===0?[]:$.toArray(o):null}},S=class le{static Op=Sy(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=le.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===K.CODES["-"]?"\\":""}static fromRegexp(e){let t=new le(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case le.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case le.Op.EMPTY_MATCH:e+="(?:)";break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:{let t=this.subs[0];switch(t.op>le.Op.CAPTURE||t.op===le.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case le.Op.STAR:e+="*";break;case le.Op.PLUS:e+="+";break;case le.Op.QUEST:e+="?";break;case le.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&q.NON_GREEDY)!==0&&(e+="?");break}case le.Op.CONCAT:for(let t of this.subs)t.op===le.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case le.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case le.Op.LITERAL:(this.flags&q.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=$.escapeRune(t);(this.flags&q.FOLD_CASE)!==0&&(e+=")");break;case le.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case le.Op.ANY_CHAR:e+="(?s:.)";break;case le.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case le.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case le.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==le.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case le.Op.BEGIN_TEXT:e+="\\A";break;case le.Op.END_TEXT:(this.flags&q.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case le.Op.BEGIN_LINE:e+="^";break;case le.Op.END_LINE:e+="$";break;case le.Op.WORD_BOUNDARY:e+="\\b";break;case le.Op.NO_WORD_BOUNDARY:e+="\\B";break;case le.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===re.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=le.quoteIfHyphen(n),e+=$.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=$.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=le.quoteIfHyphen(n),e+=$.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=$.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===le.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!le.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<le.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case le.Op.ALTERNATE:case le.Op.CONCAT:return e.subs.length;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:case le.Op.CAPTURE:case le.Op.PLB:case le.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof le)||e.op!==t.op)return!1;switch(e.op){case le.Op.END_TEXT:if((e.flags&q.WAS_DOLLAR)!==(t.flags&q.WAS_DOLLAR))return!1;break;case le.Op.LITERAL:case le.Op.CHAR_CLASS:if((e.flags&q.FOLD_CASE)!==(t.flags&q.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case le.Op.ALTERNATE:case le.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY))return!1;break;case le.Op.REPEAT:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case le.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case le.Op.PLB:case le.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},tf=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},ey=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let O=0;for(let V=0;V<g.length;V++){let W=O*e+g[V],ee=t.get(W);ee===void 0&&(ee=n.length,t.set(W,ee),n.push(O),s.push(g[V]),i.push(i[O]+1),a.push(0)),O=ee}a[O]=1}let o=n.length,c=new Int32Array(o-1);for(let g=1;g<o;g++)c[g-1]=g;c.sort((g,O)=>n[g]-n[O]||s[g]-s[O]);let l=new Int32Array(o+1);for(let g=1;g<o;g++)l[n[g]+1]++;for(let g=0;g<o;g++)l[g+1]+=l[g];let h=new Int32Array(o-1);for(let g=0;g<c.length;g++)h[g]=s[c[g]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let g=0;g<o;g++)d[g]=g;d.sort((g,O)=>i[g]-i[O]);let p=new Int32Array(o),E=Uint8Array.from(a);for(let g=1;g<o;g++){let O=d[g],V=n[O];if(V!==0){let W=p[V],ee=this.next(W,s[O]);for(;ee<0&&W!==0;)W=p[W],ee=this.next(W,s[O]);p[O]=ee>=0?ee:0}E[O]|=E[p[O]]}this.fail=p,this.match=E,this.maxLength=i.reduce((g,O)=>Math.max(g,O),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},kv=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},De=class $i{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===$i.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new ey(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new ey(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case $i.Type.NONE:return!0;case $i.Type.EXACT:return this.occursFrom(e,t,n);case $i.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case $i.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},xv=class Ji{static build(e){if(!e)return new De(De.Type.NONE);let t=tf.walk(e,Ji.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===De.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>Ji.leaf(e),enter:e=>Ji.enter(e),child:(e,t,n)=>Ji.child(e,t,n),leave:(e,t)=>Ji.leave(e,t)};static leaf(e){if(e.op!==S.Op.LITERAL)return new De(De.Type.NONE);if(e.runes.length===0||(e.flags&q.FOLD_CASE)!==0)return new De(De.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(re.isUnsearchable(e.runes[s]))return new De(De.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new De(De.Type.EXACT);return n.str=t,n.bytes=$.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case S.Op.CAPTURE:case S.Op.PLUS:return{result:void 0,subs:null,sub:null};case S.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new De(De.Type.NONE)};case S.Op.CONCAT:return{result:void 0,pf:new De(De.Type.AND),subs:[]};case S.Op.ALTERNATE:return{result:void 0,pf:new De(De.Type.OR),subs:[]};default:return{result:new De(De.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===De.Type.AND){if(n.type===De.Type.NONE)return;if(n.type===De.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===De.Type.NONE){t.result=new De(De.Type.NONE);return}if(n.type===De.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===De.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===De.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>De.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new De(De.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new De(De.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==De.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>De.MAX_AC_UNITS?new De(De.Type.NONE):(n.allExact=!0,n.cost=1,n):o>De.MAX_SCANS?new De(De.Type.NONE):(n.cost=o,n)}},rn=class{constructor(r=0,e=0){this.head=r,this.tail=e}},Fv=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new M(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:e.push(n.out,n.arg);break;case M.MATCH:case M.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===M.NOP||e.op===M.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!M.isRuneOp(e.op)||e.runes.length!==1)return[e.op===M.MATCH,r];for(;M.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&q.FOLD_CASE)===0&&!re.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===M.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case M.EMPTY_WIDTH:r|=t.arg;break;case M.FAIL:return-1;case M.CAPTURE:case M.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new rn(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Se=class{constructor(r,e){this.sign=r,this.cls=e}},ty=[48,57],ny=[9,10,12,13,32,32],ry=[48,57,65,90,95,95,97,122],sy=new Map([["\\d",new Se(1,ty)],["\\D",new Se(-1,ty)],["\\s",new Se(1,ny)],["\\S",new Se(-1,ny)],["\\w",new Se(1,ry)],["\\W",new Se(-1,ry)]]),iy=[48,57,65,90,97,122],ay=[65,90,97,122],oy=[0,127],uy=[9,9,32,32],cy=[0,31,127,127],ly=[48,57],hy=[33,126],By=[97,122],dy=[32,126],fy=[33,47,58,64,91,96,123,126],py=[9,13,32,32],gy=[65,90],my=[48,57,65,90,95,95,97,122],Cy=[48,57,65,70,97,102],Ey=new Map([["[:alnum:]",new Se(1,iy)],["[:^alnum:]",new Se(-1,iy)],["[:alpha:]",new Se(1,ay)],["[:^alpha:]",new Se(-1,ay)],["[:ascii:]",new Se(1,oy)],["[:^ascii:]",new Se(-1,oy)],["[:blank:]",new Se(1,uy)],["[:^blank:]",new Se(-1,uy)],["[:cntrl:]",new Se(1,cy)],["[:^cntrl:]",new Se(-1,cy)],["[:digit:]",new Se(1,ly)],["[:^digit:]",new Se(-1,ly)],["[:graph:]",new Se(1,hy)],["[:^graph:]",new Se(-1,hy)],["[:lower:]",new Se(1,By)],["[:^lower:]",new Se(-1,By)],["[:print:]",new Se(1,dy)],["[:^print:]",new Se(-1,dy)],["[:punct:]",new Se(1,fy)],["[:^punct:]",new Se(-1,fy)],["[:space:]",new Se(1,py)],["[:^space:]",new Se(-1,py)],["[:upper:]",new Se(1,gy)],["[:^upper:]",new Se(-1,gy)],["[:word:]",new Se(1,my)],["[:^word:]",new Se(-1,my)],["[:xdigit:]",new Se(1,Cy)],["[:^xdigit:]",new Se(-1,Cy)]]),_y=new WeakMap,Ar=class Rs{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=$.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=_y.get(e)??Math.max(Rs.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),_y.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Rs.isClean(this.r,this.len))return this;Rs.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&q.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Rs.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=re.MIN_FOLD&&t>=re.MAX_FOLD)return this.appendRange(e,t);if(t<re.MIN_FOLD||e>re.MAX_FOLD)return this.appendRange(e,t);e<re.MIN_FOLD&&(this.appendRange(e,re.MIN_FOLD-1),e=re.MIN_FOLD),t>re.MAX_FOLD&&(this.appendRange(re.MAX_FOLD+1,t),t=re.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=re.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=re.MAX_RUNE&&this.appendRange(t,re.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=re.MAX_RUNE&&this.appendRange(t,re.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=re.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=re.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Rs().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Rs.charClassToString(this.r,this.len)}},Lv=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=$.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Bl=class ue{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new C(new Uint32Array([0,re.MAX_RUNE,1]));static ASCII_TABLE=new C(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:ue.ANY_TABLE,fold:ue.ANY_TABLE,sign:1}:e==="Ascii"?{tab:ue.ASCII_TABLE,fold:ue.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Ft.CATEGORIES.get("Cn"),fold:Ft.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Ft.CATEGORIES.get("LC"),fold:Ft.FOLD_CATEGORIES.get("LC"),sign:1}:Ft.CATEGORIES.has(e)?{tab:Ft.CATEGORIES.get(e),fold:Ft.FOLD_CATEGORIES.get(e),sign:1}:Ft.SCRIPTS.has(e)?{tab:Ft.SCRIPTS.get(e),fold:Ft.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<re.MIN_FOLD||e>re.MAX_FOLD)return e;let t=e,n=e;for(e=re.simpleFold(e);e!==n;e=re.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===S.Op.EMPTY_MATCH)return null;if(e.op===S.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===S.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new S(S.Op.LITERAL);return n.flags=t,n.runes=$.stringToRunes(e),n}static parse(e,t){return new ue(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=ue.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=ue.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Oe(ue.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&re.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==K.CODES._&&!$.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=K.CODES[0]&&e.peek()<=K.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===K.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===S.Op.LITERAL&&e.runes.length===1||e.op===S.Op.CHAR_CLASS||e.op===S.Op.ANY_CHAR_NOT_NL||e.op===S.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case S.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case S.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case S.Op.ANY_CHAR_NOT_NL:return t!==K.CODES[`
`];case S.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case S.Op.ANY_CHAR:break;case S.Op.ANY_CHAR_NOT_NL:ue.matchRune(t,K.CODES[`
`])&&(e.op=S.Op.ANY_CHAR);break;case S.Op.CHAR_CLASS:{let n=new Ar(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===S.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case S.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=S.Op.CHAR_CLASS,e.runes=new Ar().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Oe(ue.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case K.CODES[1]:case K.CODES[2]:case K.CODES[3]:case K.CODES[4]:case K.CODES[5]:case K.CODES[6]:case K.CODES[7]:if(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7])break;case K.CODES[0]:{let s=n-K.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7]);i++)s=s*8+e.peek()-K.CODES[0],e.skip(1);return s}case K.CODES.x:{if(!e.more())break;if(n=e.pop(),n===K.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===K.CODES["}"])break;let c=$.unhex(n);if(c<0||(o=o*16+c,o>re.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=$.unhex(n);if(!e.more())break;n=e.pop();let i=$.unhex(n);if(s<0||i<0)break;return s*16+i}case K.CODES.a:return K.CODES["\x07"];case K.CODES.f:return K.CODES["\f"];case K.CODES.n:return K.CODES[`
`];case K.CODES.r:return K.CODES["\r"];case K.CODES.t:return K.CODES["	"];case K.CODES.v:return K.CODES["\v"];default:if(n<=re.MAX_ASCII&&!$.isalnum(n))return n}throw new Oe(ue.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Oe(ue.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?ue.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===S.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new S(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>ue.MAX_RUNES)throw new Oe(ue.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>ue.MAX_SIZE)throw new Oe(ue.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===S.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(ue.MAX_SIZE/this.repeats)?this.repeats=ue.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(ue.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,ue.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case S.Op.LITERAL:n=e.runes.length;break;case S.Op.PLB:case S.Op.NLB:n=4+t.get(e.subs[0]);break;case S.Op.CAPTURE:case S.Op.STAR:n=2+t.get(e.subs[0]);break;case S.Op.PLUS:case S.Op.QUEST:n=1+t.get(e.subs[0]);break;case S.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case S.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case S.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>ue.MAX_HEIGHT)throw new Oe(ue.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<ue.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!S.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===S.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~q.FOLD_CASE))return null;e.op=S.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~q.FOLD_CASE}else if(e.op===S.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&re.simpleFold(e.runes[0])===e.runes[2]&&re.simpleFold(e.runes[2])===e.runes[0]||e.op===S.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&re.simpleFold(e.runes[0])===e.runes[1]&&re.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|q.FOLD_CASE))return null;e.op=S.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|q.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==S.Op.LITERAL||i.op!==S.Op.LITERAL||(s.flags&q.FOLD_CASE)!==(i.flags&q.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(S.Op.LITERAL);return n.flags=t,(t&q.FOLD_CASE)!==0&&(e=ue.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=ue.MAX_GROUP_DEPTH)throw new Oe(ue.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(S.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&q.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=q.NON_GREEDY),a!==-1))throw new Oe(ue.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new Oe(ue.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(S.isPseudoOp(l.op))throw new Oe(ue.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===S.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new Oe(ue.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===S.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(S.Op.EMPTY_MATCH)):this.repush(this.collapse(e,S.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(S.Op.NO_MATCH)):this.repush(this.collapse(e,S.Op.ALTERNATE))}cleanAlt(e){e.op===S.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Ar.isClean(e.runes,e.runes.length))&&(e.runes=new Ar(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===re.MAX_RUNE?(e.runes=new Int32Array(0),e.op=S.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===re.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=S.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===S.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===S.Op.CONCAT&&this.size!==null,s=t===S.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let p=0;p<d.subs.length;p++)c[l++]=d.subs[p];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=ue.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=ue.MAX_HEIGHT)throw new Oe(ue.ERR_NESTING_DEPTH);let l=this.hoist(s,S.Op.ALTERNATE);n=ue.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=ue.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(S.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===S.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===S.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&q.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(S.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=ue.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(ue.isCharClass(e.first)||e.first.op===S.Op.REPEAT&&e.first.min===e.first.max&&ue.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&ue.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)ue.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===S.Op.EMPTY_MATCH&&e[s+1].op===S.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===S.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===S.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=S.Op.EMPTY_MATCH,e.subs=S.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===S.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=S.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===S.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=S.Op.EMPTY_MATCH,e.subs=S.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(S.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&q.LITERAL)!==0)return ue.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new Lv(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case K.CODES["("]:if((this.flags&q.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&q.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case K.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case K.CODES[")"]:this.parseRightParen(),s.skip(1);break;case K.CODES["^"]:(this.flags&q.ONE_LINE)!==0?this.op(S.Op.BEGIN_TEXT):this.op(S.Op.BEGIN_LINE),s.skip(1);break;case K.CODES.$:(this.flags&q.ONE_LINE)!==0?this.op(S.Op.END_TEXT).flags|=q.WAS_DOLLAR:this.op(S.Op.END_LINE),s.skip(1);break;case K.CODES["."]:(this.flags&q.DOT_NL)!==0?this.op(S.Op.ANY_CHAR):this.op(S.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case K.CODES["["]:this.parseClass(s);break;case K.CODES["*"]:case K.CODES["+"]:case K.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case K.CODES["*"]:a=S.Op.STAR;break;case K.CODES["+"]:a=S.Op.PLUS;break;case K.CODES["?"]:a=S.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case K.CODES["{"]:{let a=s.pos(),o=ue.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&re.MAX_BMP)<<16>>16,this.repeat(S.Op.REPEAT,t,n,i,s,e);break}case K.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&q.PERL_X)!==0&&s.more())switch(s.pop()){case K.CODES.A:this.op(S.Op.BEGIN_TEXT);break e;case K.CODES.b:this.op(S.Op.WORD_BOUNDARY);break e;case K.CODES.B:this.op(S.Op.NO_WORD_BOUNDARY);break e;case K.CODES.C:throw new Oe(ue.ERR_INVALID_ESCAPE,"\\C");case K.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let p=l.codePointAt(d);this.literal(p),d+=$.charCount(p)}break e}case K.CODES.z:this.op(S.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(S.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Ar;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new Ar;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(ue.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Oe(ue.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Oe(ue.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!ue.isValidCaptureName(l))throw new Oe(ue.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new Oe(ue.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case K.CODES.i:s|=q.FOLD_CASE,a=!0;break;case K.CODES.m:s&=~q.ONE_LINE,a=!0;break;case K.CODES.s:s|=q.DOT_NL,a=!0;break;case K.CODES.U:s|=q.NON_GREEDY,a=!0;break;case K.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case K.CODES[":"]:case K.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===K.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Oe(ue.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(S.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===S.Op.VERTICAL_BAR&&ue.isCharClass(this.stack[e-1])&&ue.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return ue.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===S.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Oe(ue.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==S.Op.LEFT_PAREN)throw new Oe(ue.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(ue.hasCapture(e))throw new Oe(ue.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=S.Op.PLB:t.op=S.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=S.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&q.PERL_X)===0||!e.more()||e.pop()!==K.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=sy.has(s)?sy.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&q.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Ey.has(i)?Ey.get(i):null;if(a===null)throw new Oe(ue.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&q.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&q.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===K.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Oe(ue.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==K.CODES["{"])a=$.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new Oe(ue.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===K.CODES["^"]&&(s=0-s,a=a.substring(1));let o=ue.unicodeTable(a);if(o===null)throw new Oe(ue.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&q.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new Ar().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(S.Op.CHAR_CLASS);n.flags=this.flags;let s=new Ar,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&q.CLASS_NL)===0&&s.appendRange(K.CODES[`
`],K.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==K.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&q.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Oe(ue.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=ue.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=ue.parseClassChar(e,t),l<c)throw new Oe(ue.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&q.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Vv=new Int32Array([0,K.CODES[`
`]-1,K.CODES[`
`]+1,re.MAX_RUNE]),yy=new Int32Array([0,re.MAX_RUNE]),cl=class{constructor(r=0,e=new rn,t=!1){this.i=r,this.out=e,this.nullable=t}},ky=class jo{static FIXED_INSTS=2;static compileRegexp(e){let t=new jo,n=t.compile(e);return t.prog.patch(n.out,t.newInst(M.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new jo;if(e.length===0)return t.prog.start=t.newInst(M.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(M.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(M.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Fv,this.maxInst=Bl.MAX_SIZE+jo.FIXED_INSTS,this.newInst(M.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Ho(`${Bl.ERR_LARGE}: the program needs more than ${this.maxInst-jo.FIXED_INSTS} instructions`);return this.prog.addInst(e),new cl(this.prog.numInst()-1,new rn,!0)}nop(){let e=this.newInst(M.NOP);return e.out=new rn(e.i<<1,e.i<<1),e}fail(){return new cl}cap(e){let t=this.newInst(M.CAPTURE);return t.out=new rn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new cl(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new rn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new rn(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new rn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new rn(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new cl(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(M.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new rn(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(M.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=q.FOLD_CASE,(e.length!==1||re.simpleFold(e[0])===e[0])&&(t&=~q.FOLD_CASE),s.arg=t,n.out=new rn(n.i<<1,n.i<<1),(t&q.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=M.RUNE1:e.length===2&&e[0]===0&&e[1]===re.MAX_RUNE?s.op=M.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===K.CODES[`
`]-1&&e[2]===K.CODES[`
`]+1&&e[3]===re.MAX_RUNE&&(s.op=M.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(M.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(yy,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(M.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new rn(c.i<<1,c.i<<1),c}compile(e){return tf.walk(e,this.walker)}leaf(e){switch(e.op){case S.Op.NO_MATCH:return this.fail();case S.Op.EMPTY_MATCH:return this.nop();case S.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case S.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case S.Op.ANY_CHAR_NOT_NL:return this.rune(Vv,0);case S.Op.ANY_CHAR:return this.rune(yy,0);case S.Op.BEGIN_LINE:return this.empty($.EMPTY_BEGIN_LINE);case S.Op.END_LINE:return this.empty($.EMPTY_END_LINE);case S.Op.BEGIN_TEXT:return this.empty($.EMPTY_BEGIN_TEXT);case S.Op.END_TEXT:return this.empty($.EMPTY_END_TEXT);case S.Op.WORD_BOUNDARY:return this.empty($.EMPTY_WORD_BOUNDARY);case S.Op.NO_WORD_BOUNDARY:return this.empty($.EMPTY_NO_WORD_BOUNDARY);case S.Op.CONCAT:case S.Op.ALTERNATE:return this.nop();default:throw new Ho("regexp: unhandled case in compile")}}enter(e){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return{result:void 0,sub:null};case S.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case S.Op.CONCAT:case S.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Ho("regexp: unhandled case in compile")}}child(e,t,n){e.op===S.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===S.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case S.Op.PLB:case S.Op.NLB:return this.lookBehind(t.sub,e.lb);case S.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case S.Op.STAR:return this.star(t.sub,(e.flags&q.NON_GREEDY)!==0);case S.Op.PLUS:return this.plus(t.sub,(e.flags&q.NON_GREEDY)!==0);case S.Op.QUEST:return this.quest(t.sub,(e.flags&q.NON_GREEDY)!==0);case S.Op.CONCAT:case S.Op.ALTERNATE:return t.f;default:throw new Ho("regexp: unhandled case in compile")}}},xy=class vt{static simplify(e){return e===null?null:tf.walk(e,vt.WALKER)}static WALKER={leaf:e=>vt.leaf(e),enter:e=>vt.enter(e),child:(e,t,n,s)=>vt.child(e,t,n,s),leave:(e,t)=>vt.leave(e,t)};static leaf(e){if(e.op===S.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new S(S.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===re.MAX_RUNE)return new S(S.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===re.MAX_RUNE)return new S(S.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.CAPTURE:case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return{result:void 0,subs:null,sub:null};case S.Op.CONCAT:case S.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case S.Op.REPEAT:return e.min===0&&e.max===0?{result:new S(S.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===S.Op.CONCAT){if(n.op===S.Op.NO_MATCH){t.result=new S(S.Op.NO_MATCH);return}if(n.op===S.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===S.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===S.Op.NO_MATCH){t.changed=!0;return}if(n.op===S.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case S.Op.PLB:case S.Op.NLB:case S.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=S.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case S.Op.CONCAT:case S.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new S(e.op===S.Op.CONCAT?S.Op.EMPTY_MATCH:S.Op.NO_MATCH);if(n.length===1)return n[0];let s=S.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case S.Op.STAR:case S.Op.PLUS:case S.Op.QUEST:return vt.simplify1(e.op,e.flags,t.sub,e);case S.Op.REPEAT:return vt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return vt.simplify1(S.Op.STAR,e.flags,t,null);if(e.min===1)return vt.simplify1(S.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(vt.simplify1(S.Op.PLUS,e.flags,t,null)),vt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=vt.simplify1(S.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=vt.simplify1(S.Op.QUEST,e.flags,vt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?vt.concat(n):new S(S.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===S.Op.NO_MATCH)return new S(S.Op.NO_MATCH);if(i.op!==S.Op.EMPTY_MATCH){if(i.op===S.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new S(S.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new S(S.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===S.Op.EMPTY_MATCH)return n;if(n.op===S.Op.NO_MATCH)return e===S.Op.PLUS?n:new S(S.Op.EMPTY_MATCH);if(e===n.op&&(t&q.NON_GREEDY)===(n.flags&q.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&q.NON_GREEDY)===(t&q.NON_GREEDY)&&n===s.subs[0])return s;let i=new S(e);return i.flags=t,i.subs=[n],i}},Mv=class Ps{static initTest(e){let t=Ps.compile(e),n=new Ps(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Ps.compileImpl(e,q.PERL,!1)}static compilePOSIX(e){return Ps.compileImpl(e,q.POSIX,!0)}static compileImpl(e,t,n){let s=Bl.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=xv.build(s);s=xy.simplify(s);let c=ky.compileRegexp(s),l=new Ps(e,c,i,n);l.prefilter=o.type===De.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=$.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Ps.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Yd.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new ef(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===q.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===q.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new Dv(this.prog):null}createPrefilterState(){return this.prefilter!==null?new kv(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===q.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return Yd.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=ul.maxBitStateLen(this.prog)?ul.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=ul.maxBitStateLen(this.prog))return ul.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Ny.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof ks||($.isByteArray(e)?e=Os.utf8(e):e=Os.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n,s):xe.fromUTF8(e.asBytes(),0,n,s),l=i===q.ANCHOR_BOTH?i:q.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n):xe.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=xe.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,q.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let p=o.step(i)&7;if(i+p>d[1]?i+=p:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,q.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let p=!0;if(d[1]===a){d[0]===c&&(p=!1);let E=e.step(a);E<0?a=i+1:a+=E&7}else a=d[1];c=d[1],p&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t);return n.length===0?null:n}},pO=class Ns{static UNANCHORED=q.UNANCHORED;static ANCHOR_START=q.ANCHOR_START;static ANCHOR_BOTH=q.ANCHOR_BOTH;constructor(e=Ns.UNANCHORED,t=0,n=8388608){if(![Ns.UNANCHORED,Ns.ANCHOR_START,Ns.ANCHOR_BOTH].includes(e))throw new Ay("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if($.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:$.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=q.PERL;(t&wt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&wt.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Ho("Cannot add patterns after compile");$.checkPattern(e),e=$.toText(e);let t=e;(this.jsFlags&wt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&wt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&wt.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Bl.parse(t,this.re2Flags);return this.regexps.push(xy.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=ky.compileSet(this.regexps),this.dfa=new ef(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=$.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e),n=q.UNANCHORED;this.anchor===Ns.ANCHOR_START?n=q.ANCHOR_START:this.anchor===Ns.ANCHOR_BOTH&&(n=q.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Ny.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},Fy=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Gv=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=re.MAX_RUNE&&e.push([t,re.MAX_RUNE]),e},ll=r=>`\\x{${r.toString(16).toUpperCase()}}`,Ly=r=>r.map(([e,t])=>e===t?ll(e):`${ll(e)}-${ll(t)}`).join(""),wy=Ly(Fy),Uv=Ly(Gv(Fy)),Hv="[^\\n\\r\\x{2028}\\x{2029}]",jv="unsupported named backreference",Dy="unsupported class set syntax of the v flag",qv=class Zn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Zn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!$.isString(e))return e;e=$.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],p=!1,E=null,g=0;for(;g<c;){let V=e[g];if(V==="\\"){if(g+1<c)switch(V=e[g+1],V){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<c){let Y=e[g+2].charCodeAt(0);if(Y>=65&&Y<=90||Y>=97&&Y<=122){let de=Y%32;a+="\\x",a+=(de>>4).toString(16).toUpperCase(),a+=(de&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<c)if(e[g+2]==="{"){let Y=g+3,de=!1,Ce=!1;for(;Y<c;){let fe=e[Y];if(fe==="}"){Ce=!0;break}if(!Zn.isHexadecimal(fe))break;de=!0,Y++}if(Ce&&de){a+="\\x",g+=2,o=!0;continue}}else{let Y=Zn.unicodeEscapeAt(e,g);if(Y>=0){let de=Y>=55296&&Y<=56319?Zn.unicodeEscapeAt(e,g+6):-1;de>=56320&&de<=57343?(a+=ll((Y-55296<<10)+(de-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let Y=!1;if(g+2<c&&e[g+2]==="{"){let de=g+3,Ce=!1,fe=!1;for(;de<c;){let A=e[de];if(A==="}"){fe=!0;break}if(!Zn.isHexadecimal(A))break;Ce=!0,de++}fe&&Ce&&(Y=!0)}else g+3<c&&Zn.isHexadecimal(e[g+2])&&Zn.isHexadecimal(e[g+3])&&(Y=!0);Y?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{l?(a+=V==="s"?wy:Uv,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(V==="s"?"[":"[^")+wy+"]",g+=2),o=!0;continue}case"k":if(!l&&E===null){let Y=e[g+2]==="<"?e.indexOf(">",g+3):-1;E=Y<0?"\\k":e.substring(g,Y+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+V,g+=2;continue;default:{if(V==="q"&&l&&i)throw new Oe(Dy,e.substring(h));let Y=e.codePointAt(g+1);if(Y>=48&&Y<=57||Y>=65&&Y<=90||Y>=97&&Y<=122){let de=$.charCount(Y);a+=e.substring(g+1,g+1+de),g+=de+1,o=!0}else{a+="\\";let de=$.charCount(Y);a+=e.substring(g+1,g+1+de),g+=de+1}continue}}}else if(V==="/"){a+="\\/",g+=1,o=!0;continue}else if(V==="."&&!l&&n&&!s){a+=Hv,g+=1,o=!0;continue}else{if(l&&i&&(V==="["||(V==="-"||V==="&")&&e[g+1]===V))throw new Oe(Dy,e.substring(h));if(l&&V==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(V==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}l||(h=g),l=!0}else if(V==="]")l=!1;else if(!l&&V==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<c&&!"=!>)".includes(e[g+3])){p=!0,a+="(?P<",g+=3,o=!0;continue}s=Zn.dotAllInGroup(e,g+2,s)}}else!l&&V===")"&&d.length>0&&(s=d.pop())}let W=e.codePointAt(g),ee=$.charCount(W);a+=e.substring(g,g+ee),g+=ee}if(p&&E!==null)throw new Oe(jv,E);let O=o?a:e;return t.length>0?`(?${t})${O}`:O}},Iy=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},dl=class Sn{static CASE_INSENSITIVE=wt.CASE_INSENSITIVE;static DOTALL=wt.DOTALL;static MULTILINE=wt.MULTILINE;static DISABLE_UNICODE_GROUPS=wt.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=wt.LONGEST_MATCH;static LOOKBEHINDS=wt.LOOKBEHINDS;static quote(e){return $.quoteMeta(e)}static quoteReplacement(e,t=!1){return W_.quoteReplacement(e,t)}static translateRegExp(e){return qv.translate(e)}static compile(e,t=0){$.checkPattern(e),$.checkFlags(t),e=$.toText(e);let n=e;(t&Sn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Sn.DOTALL)!==0&&(n=`(?s)${n}`),(t&Sn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=q.PERL;(t&Sn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&Sn.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND);let i=new Sn(e,t);return i.re2Input=Mv.compileImpl(n,s,(t&Sn.LONGEST_MATCH)!==0),i}static matches(e,t){return Sn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Sn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return $.isByteArray(e)&&(e=Os.utf8(e)),new W_(this,e)}test(e){return $.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=$.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e);return this.re2Input.executeEngine(t,0,q.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Iy(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:$.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Iy(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */var Ka="13.5.0";function Jw(r){Ka=r}/**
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
 */var ti=new Dr("@firebase/firestore");function ta(){return ti.logLevel}function J(r,...e){if(ti.logLevel<=Te.DEBUG){let t=e.map(_m);ti.debug(`Firestore (${Ka}): ${r}`,...t)}}function Xe(r,...e){if(ti.logLevel<=Te.ERROR){let t=e.map(_m);ti.error(`Firestore (${Ka}): ${r}`,...t)}}function un(r,...e){if(ti.logLevel<=Te.WARN){let t=e.map(_m);ti.warn(`Firestore (${Ka}): ${r}`,...t)}}function _m(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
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
 */function ae(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,zw(r,n,t)}function zw(r,e,t){let n=`FIRESTORE (${Ka}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Xe(n),new Error(n)}function X(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||zw(e,s,n)}function he(r,e){return r}/**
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
 */function Kv(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */var ha=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Kv(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function Ee(r,e){return r<e?-1:r>e?1:0}function cu(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return nf(s)===nf(i)?Ee(s,i):nf(s)?1:-1}return Ee(r.length,e.length)}var $v=55296,Jv=57343;function nf(r){let e=r.charCodeAt(0);return e>=$v&&e<=Jv}function Ba(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function Ww(r){return r+"\0"}/**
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
 */var He=class r{constructor(e,t){this.comparator=e,this.root=t||xn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,xn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,xn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new aa(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new aa(this.root,e,this.comparator,!1)}getReverseIterator(){return new aa(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new aa(this.root,e,this.comparator,!0)}},aa=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},xn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ae(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ae(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ae(27949);return e+(this.isRed()?0:1)}};xn.EMPTY=null,xn.RED=!0,xn.BLACK=!1;xn.EMPTY=new class{constructor(){this.size=0}get key(){throw ae(57766)}get value(){throw ae(16141)}get color(){throw ae(16727)}get left(){throw ae(29726)}get right(){throw ae(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new xn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Fe=class r{constructor(e){this.comparator=e,this.data=new He(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Sl(this.data.getIterator())}getIteratorFrom(e){return new Sl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Sl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function zi(r){return r.hasNext()?r.getNext():void 0}/**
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
 */var H={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends Gt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var da="__name__",Rl=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ae(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ae(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Ee(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):cu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Yn.fromString(e.substring(4,e.length-2))}},ve=class r extends Rl{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new Q(H.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},zv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,rt=class na extends Rl{construct(e,t,n){return new na(e,t,n)}static isValidIdentifier(e){return zv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),na.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===da}static keyField(){return new na([da])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new Q(H.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new Q(H.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Q(H.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new Q(H.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new na(t)}static emptyPath(){return new na([])}};/**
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
 */var Qt=class r{constructor(e){this.fields=e,e.sort(rt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Fe(rt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ba(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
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
 */function ni(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function rs(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function Qw(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function Yw(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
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
 */var te=class r{constructor(e){this.path=e}static fromPath(e){return new r(ve.fromString(e))}static fromName(e){return new r(ve.fromString(e).popFirst(5))}static empty(){return new r(ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ve.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new ve(e.slice()))}};/**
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
 */function Xw(r,e,t){if(!t)throw new Q(H.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Zw(r,e,t,n){if(e===!0&&n===!0)throw new Q(H.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Vy(r){if(!te.isDocumentKey(r))throw new Q(H.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function My(r){if(te.isDocumentKey(r))throw new Q(H.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Uu(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Hu(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ae(12329,{type:typeof r})}function Ii(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new Q(H.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Hu(r);throw new Q(H.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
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
 */function Ze(r,e){let t={typeString:r};return e&&(t.value=e),t}function ju(r,e){if(!Uu(r))throw new Q(H.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new Q(H.INVALID_ARGUMENT,t);return!0}/**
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
 */var Gy=-62135596800,Uy=1e6,Ge=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Uy);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new Q(H.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Gy)throw new Q(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Uy}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Q(H.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Ee(this.nanoseconds,e.nanoseconds):Ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ju(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Gy;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ge._jsonSchemaVersion="firestore/timestamp/1.0",Ge._jsonSchema={type:Ze("string",Ge._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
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
 */var Pl=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var Ve=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Pl("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ve.EMPTY_BYTE_STRING=new Ve("");var Wv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function or(r){if(X(!!r,39018),typeof r=="string"){let e=0,t=Wv.exec(r);if(X(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ue(r.seconds),nanos:Ue(r.nanos)}}function Ue(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function mn(r){return typeof r=="string"?Ve.fromBase64String(r):Ve.fromUint8Array(r)}/**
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
 */var eD="server_timestamp",tD="__type__",nD="__previous_value__",rD="__local_write_time__";function Kh(r){return(r?.mapValue?.fields||{})[tD]?.stringValue===eD}function qu(r){let e=r.mapValue.fields[nD];return Kh(e)?qu(e):e}function fa(r){let e=or(r.mapValue.fields[rD].timestampValue);return new Ge(e.seconds,e.nanos)}/**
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
 */var df=class{constructor(e,t,n,s,i,a,o,c,l,h,d,p,E){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=p,this.grpcFlowControlWindow=E}},Nl="(default)",Fr=class r{constructor(e,t){this.projectId=e,this.database=t||Nl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Nl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function sD(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new Q(H.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fr(r.options.projectId,e)}/**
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
 */var Ye=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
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
 */var Ct,oa,ff,yl,wl,Yo;Ye.C=59,Ye.p=646456993,Ye.m=-646457032,Ye.M=0xccccccccccccd00,Ye.oe=0x8000000000000000n,Ye.H=2147483648,Ye.te=0x00000000ffffffffn,Ye._e=0xffffffff00000000n,Ye.N=Math.log(10)/Math.log(2),Ye.B=1/Math.log(2),Ye.q=2147483647,Ye.S=0xffffffffn,Ye.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Ye.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Le=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Ye.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ft(r,Ct,"f",oa)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ft(r,Ct,"f",oa)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ft(r,Ct,"m",ff).call(r,this.u)+ft(r,Ct,"m",ff).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Ye.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,ft(r,Ct,"m",Yo).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ft(r,Ct,"m",yl).call(r,e,n);)t[s++]=ft(r,Ct,"m",wl).call(r,e,n++);if(e[n]==="."){let c=++n;for(;ft(r,Ct,"m",yl).call(r,e,n);)t[s++]=ft(r,Ct,"m",wl).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;ft(r,Ct,"m",yl).call(r,e,n);)if(c=10*c+ft(r,Ct,"m",wl).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Ye.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};Ct=Le,ff=function(e){return e.toString(16).padStart(16,"0")},yl=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},wl=function(e,t){return e.codePointAt(t)-48},Yo=function(e){return e+Ye.q},oa={value:Number(Ye.S)},Le.he=new Le(!1,0,0n,0n),Le.Te=new Le(!0,0,0n,0n),Le.NaN=new Le(!1,ft(Le,Ct,"f",oa),1n<<63n,0n),Le.le=new Le(!0,ft(Le,Ct,"f",oa),0n,0n),Le.Ee=new Le(!1,ft(Le,Ct,"f",oa),0n,0n),new Le(!0,ft(Le,Ct,"m",Yo).call(Le,63),0n,0n),new Le(!1,ft(Le,Ct,"m",Yo).call(Le,0),0n,0n),new Le(!0,ft(Le,Ct,"m",Yo).call(Le,0),0n,0n);/**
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
 */var $s=-1;function $h(r){return r==null}function pa(r){return r===0&&1/r==-1/0}function iD(r){return typeof r=="number"&&Number.isInteger(r)&&!pa(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function aD(r){return typeof r=="string"}/**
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
 */var Jh="__type__",zh="__vector__",ri="value",Qv="server_timestamp",ym="__min__",Ku="__max__",Pn="__regex__",ga="pattern",ma="options",si="__oid__",ss="__int__",ur="__decimal128__",nr="__request_timestamp__",lu="seconds",hu="increment",Ca="__binary__",cr={nullValue:"NULL_VALUE"},Hs={mapValue:{fields:{__type__:{stringValue:Ku}}}},oD={mapValue:{fields:{[Jh]:{stringValue:zh},[ri]:{arrayValue:{}}}}},wm={mapValue:{fields:{[ym]:{nullValue:"NULL_VALUE"}}}},Dm={mapValue:{fields:{[Ku]:{nullValue:"NULL_VALUE"}}}},uD={mapValue:{fields:{[si]:{stringValue:""}}}},cD={mapValue:{fields:{[nr]:{mapValue:{fields:{[lu]:{integerValue:0},[hu]:{integerValue:0}}}}}}},lD={mapValue:{fields:{[Pn]:{mapValue:{fields:{[ga]:{stringValue:""},[ma]:{stringValue:""}}}}}}},pe,sn;(sn=pe||(pe={})).Pe="regexValue",sn.Ie="bsonObjectIdValue",sn.Re="int32Value",sn.Ae="decimal128Value",sn.Ve="bsonTimestampValue",sn.de="bsonBinaryValue",sn.fe="minKeyValue",sn.me="maxKeyValue",sn.pe="maxValue",sn.ge="vectorValue",sn.ye="serverTimestampValue",sn.we="regularMapValue";var Hy={[zh]:pe.ge,[Ku]:pe.pe,[Qv]:pe.ye},hD={[Pn]:pe.Pe,[si]:pe.Ie,[ss]:pe.Re,[ur]:pe.Ae,[nr]:pe.Ve,[Ca]:pe.de,[ym]:pe.fe,[Ku]:pe.me},Yv=new Set(Object.values(hD)),qt={booleanValue:!0},_t={booleanValue:!1};function st(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ae(28295,{value:r});switch($u(r)){case pe.ye:return 6;case pe.pe:return 9007199254740991;case pe.ge:return 14;case pe.Pe:return 12;case pe.Ie:return 10;case pe.Re:case pe.Ae:return 3;case pe.Ve:return 5;case pe.de:return 8;case pe.fe:return 1;case pe.me:return 16;default:return 15}}function cn(r,e,t){if(r===e)return!0;let n=st(r);if(n!==st(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return fa(r).isEqual(fa(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=or(i.timestampValue),c=or(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return pD(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Ue(i.geoPointValue.latitude)===Ue(a.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(ln(i)&&ln(a))return dD(i,a)===0;if("integerValue"in i&&"integerValue"in a||Lr(i)&&Lr(a))return du(i)===du(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Ue(i.doubleValue),l=Ue(a.doubleValue);else{if(!o?.be)return!1;c=Ue(i.integerValue??i.doubleValue),l=Ue(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||pa(c)===pa(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return Ba(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>cn(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(ni(c)!==ni(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!cn(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return fD(r,e)===0;case 12:return gD(r,e)===0;case 10:return mD(r,e)===0;default:return ae(52216,{left:r})}}function Bu(r,e){return(r.values||[]).find(t=>cn(t,e))!==void 0}function Nt(r,e){if(r===e)return 0;let t=st(r),n=st(e);if(t!==n)return Ee(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Ee(r.booleanValue,e.booleanValue);case 3:return fu(r,e);case 4:return qy(r.timestampValue,e.timestampValue);case 6:return qy(fa(r),fa(e));case 7:return cu(r.stringValue,e.stringValue);case 8:return pD(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=Ee(o[l],c[l]);if(h!==0)return h}return Ee(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=Ee(Ue(i.latitude),Ue(a.latitude));return o!==0?o:Ee(Ue(i.longitude),Ue(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Ky(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[ri]?.arrayValue,h=c[ri]?.arrayValue,d=Ee(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Ky(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Hs.mapValue&&a===Hs.mapValue)return 0;if(i===Hs.mapValue)return 1;if(a===Hs.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let p=cu(c[d],h[d]);if(p!==0)return p;let E=Nt(o[c[d]],l[h[d]]);if(E!==0)return E}return Ee(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return fD(r,e);case 12:return gD(r,e);case 10:return mD(r,e);default:throw ae(23264,{ve:t})}}function du(r){let e;return e=Lr(r)?r.mapValue.fields[ss].integerValue:r.integerValue||r.doubleValue,Ue(e)}function BD(r){return r.mapValue.fields[ur].stringValue}function fu(r,e){if(ln(r)||ln(e))return dD(r,e);let t=du(r),n=du(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:Ee(t,n)}function dD(r,e){let t=jy(r),n=jy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function jy(r){return ln(r)?Le.fromString(BD(r)):Le.fromNumber(du(r))}function qy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Ee(r,e);let t=or(r),n=or(e),s=Ee(t.seconds,n.seconds);return s!==0?s:Ee(t.nanos,n.nanos)}function Ky(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Nt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return Ee(t.length,n.length)}function fD(r,e){let t=r.mapValue.fields?.[nr].mapValue?.fields?.[lu],n=e.mapValue.fields?.[nr].mapValue?.fields?.[lu],s=r.mapValue.fields?.[nr].mapValue?.fields?.[hu],i=e.mapValue.fields?.[nr].mapValue?.fields?.[hu],a=fu(t,n);return a!==0?a:fu(s,i)}function $y(r){if("bytesValue"in r)return{subtype:0,bytes:mn(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Ca],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=mn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Ve.fromUint8Array(a)}}function pD(r,e){let t=$y(r),n=$y(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function gD(r,e){let t=r.mapValue.fields,n=t?.[Pn]?.mapValue?.fields?.[ga]?.stringValue??"",s=t?.[Pn]?.mapValue?.fields?.[ma]?.stringValue??"",i=e.mapValue.fields,a=i?.[Pn]?.mapValue?.fields?.[ga]?.stringValue??"",o=i?.[Pn]?.mapValue?.fields?.[ma]?.stringValue??"",c=cu(n,a);return c!==0?c:Ee(s,o)}function mD(r,e){return cu(r.mapValue.fields?.[si]?.stringValue??"",e.mapValue.fields?.[si]?.stringValue??"")}function Ea(r){return pf(r)}function pf(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=or(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return mn(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return te.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=pf(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${pf(t.fields[a])}`;return s+"}"})(r.mapValue):ae(61005,{value:r})}function Ol(r){switch(st(r)){case 0:case 2:return 4;case 3:return ln(r)?16:8;case 4:case 11:return 16;case 6:let e=qu(r);return e?16+Ol(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?mn(r.bytesValue).approximateByteSize():Jy(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Ol(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Jy(r.mapValue);default:throw ae(13486,{value:r})}}function Jy(r){let e=0;return rs(r.fields,(t,n)=>{e+=t.length+Ol(n)}),e}function ii(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Nn(r){return!!r&&"integerValue"in r}function On(r){return!!r&&"doubleValue"in r}function ln(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return ni(e)===1&&e[ur]&&!!e[ur].stringValue}function Lr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return ni(e)===1&&e[ss]?.integerValue!==void 0}function lr(r){return Nn(r)||On(r)||!!r&&Lr(r)||!!r&&ln(r)}function Vr(r){return!!r&&"arrayValue"in r}function Yt(r){return!!r&&"nullValue"in r}function yt(r){return!(!On(r)||!isNaN(Number(r.doubleValue)))||!(!ln(r)||BD(r)!=="NaN")}function Js(r){return!!r&&"mapValue"in r}function $u(r){if(!r.mapValue?.fields)return pe.we;let e=r.mapValue.fields,t=e[Jh]?.stringValue;if(t&&Hy[t])return Hy[t];if(ni(e)===1){let n=Object.keys(e);return hD[n[0]]??pe.we}return pe.we}function gf(r){return(r?.mapValue?.fields||{})[Jh]?.stringValue===zh}function mf(r){return(r?.mapValue?.fields||{})[ri]?.arrayValue}function Zo(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return rs(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Zo(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Zo(r.arrayValue.values[t]);return e}return{...r}}function Xv(r){if("nullValue"in r)return cr;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return ii(Fr.empty(),te.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return ae(35942,{value:r});switch($u(r)){case pe.ge:return oD;case pe.Ie:return uD;case pe.Ve:return cD;case pe.de:return{bytesValue:""};case pe.Pe:return lD;case pe.Re:case pe.Ae:return{doubleValue:NaN};case pe.fe:return wm;case pe.me:return Dm;default:return{mapValue:{}}}}function Zv(r){if("nullValue"in r)return wm;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return cD;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return ii(Fr.empty(),te.empty());if("referenceValue"in r)return uD;if("geoPointValue"in r)return lD;if("arrayValue"in r)return oD;if(!("mapValue"in r))return ae(61959,{value:r});switch($u(r)){case pe.ge:return{mapValue:{}};case pe.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case pe.Ve:return{stringValue:""};case pe.de:return ii(Fr.empty(),te.empty());case pe.Pe:return{arrayValue:{}};case pe.Re:case pe.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case pe.fe:return{booleanValue:!1};case pe.me:return Hs;default:return Dm}}function zy(r,e){let t=Nt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function Wy(r,e){let t=Nt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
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
 */var It=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Zo(t)}setAll(e){let t=rt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=Zo(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());Js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return cn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Js(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){rs(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Zo(this.value))}};function CD(r){let e=[];return rs(r.fields,(t,n)=>{let s=new rt([t]);if(Js(n)&&!(function(a){return Yv.has($u(a))})(n)){let i=CD(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Qt(e)}/**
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
 */function Im(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:pa(e)?"-0":e}}function ua(r){return{integerValue:""+r}}function Wh(r,e,t){return iD(e)?ua(e):Im(r,e)}/**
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
 */var _a=class{constructor(){this._=void 0}};function eS(r,e,t){return r instanceof ai?(function(s,i){let a={fields:{[tD]:{stringValue:eD},[rD]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Kh(i)&&(i=qu(i)),i&&(a.fields[nD]=i),{mapValue:a}})(t,e):r instanceof Mr?_D(r,e):r instanceof Gr?yD(r,e):r instanceof Ur?(function(s,i){let a=ED(s,i),o=Qy(a)+Qy(s.De);return ln(a)||ln(s.De)?{mapValue:{fields:{[ur]:{stringValue:o.toString()}}}}:Lr(a)?On(s.De)?{doubleValue:o}:Nn(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[ss]:ua(o)}}}:Nn(a)&&(Nn(s.De)||Lr(s.De))?ua(o):Im(s.serializer,o)})(r,e):r instanceof oi?(function(s,i){return!lr(i)||yt(s.De)?s.De:yt(i)?i:fu(s.De,i)<0?s.De:i})(r,e):r instanceof ui?(function(s,i){return!lr(i)||yt(s.De)?s.De:yt(i)?i:fu(s.De,i)>0?s.De:i})(r,e):void 0}function tS(r,e,t){return r instanceof Mr?_D(r,e):r instanceof Gr?yD(r,e):t}function ED(r,e){return r instanceof Ur?lr(e)?e:{integerValue:0}:null}var ai=class extends _a{},Mr=class extends _a{constructor(e){super(),this.elements=e}};function _D(r,e){let t=wD(e);for(let n of r.elements)t.some(s=>cn(s,n))||t.push(n);return{arrayValue:{values:t}}}var Gr=class extends _a{constructor(e){super(),this.elements=e}};function yD(r,e){let t=wD(e);for(let n of r.elements)t=t.filter(s=>!cn(s,n));return{arrayValue:{values:t}}}var pu=class extends _a{constructor(e,t){super(),this.serializer=e,this.De=t}},Ur=class extends pu{},oi=class extends pu{},ui=class extends pu{};function Qy(r){return Nn(r)?Ue(r.integerValue):On(r)?Ue(r.doubleValue):Lr(r)?Ue(r.mapValue.fields[ss].integerValue):ln(r)?parseFloat(r.mapValue.fields[ur].stringValue):0}function wD(r){return Vr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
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
 */var Cf=class{constructor(e,t){this.field=e,this.transform=t}};function nS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Mr&&s instanceof Mr||n instanceof Gr&&s instanceof Gr?Ba(n.elements,s.elements,cn):n instanceof Ur&&s instanceof Ur||n instanceof oi&&s instanceof oi||n instanceof ui&&s instanceof ui?cn(n.De,s.De):n instanceof ai&&s instanceof ai})(r.transform,e.transform)}var Ef=class{constructor(e,t){this.version=e,this.transformResults=t}},jt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Dl(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var ya=class{};function DD(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new ci(r.key,jt.none()):new Hr(r.key,r.data,jt.none());{let t=r.data,n=It.empty(),s=new Fe(rt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new Cn(r.key,n,new Qt(s.toArray()),jt.none())}}function rS(r,e,t){r instanceof Hr?(function(s,i,a){let o=s.value.clone(),c=Xy(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof Cn?(function(s,i,a){if(!Dl(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=Xy(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(ID(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function eu(r,e,t,n){return r instanceof Hr?(function(i,a,o,c){if(!Dl(i.precondition,a))return o;let l=i.value.clone(),h=Zy(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof Cn?(function(i,a,o,c){if(!Dl(i.precondition,a))return o;let l=Zy(i.fieldTransforms,c,a),h=a.data;return h.setAll(ID(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return Dl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function sS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=ED(n.transform,s||null);i!=null&&(t===null&&(t=It.empty()),t.set(n.field,i))}return t||null}function Yy(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ba(n,s,(i,a)=>nS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Hr=class extends ya{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},Cn=class extends ya{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function ID(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function Xy(r,e,t){let n=new Map;X(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,tS(a,o,t[s]))}return n}function Zy(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,eS(i,a,e))}return n}var ci=class extends ya{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},kl=class extends ya{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var hr=class{constructor(e,t){this.position=e,this.inclusive=t}};function ew(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=te.comparator(te.fromName(a.referenceValue),t.key):n=Nt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function tw(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!cn(r.position[t],e.position[t]))return!1;return!0}/**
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
 */var xl=class{},be=class r extends xl{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new wf(e,t,n):t==="array-contains"?new Tf(e,n):t==="in"?new Fl(e,n):t==="not-in"?new bf(e,n):t==="array-contains-any"?new Af(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Df(e,n):new If(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Nt(t,this.value)):t!==null&&st(this.value)===st(t)&&this.matchesComparison(Nt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ae(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ke=class r extends xl{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return wa(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function wa(r){return r.op==="and"}function _f(r){return r.op==="or"}function Tm(r){return TD(r)&&wa(r)}function TD(r){for(let e of r.filters)if(e instanceof ke)return!1;return!0}function yf(r){if(r instanceof be)return r.field.canonicalString()+r.op.toString()+Ea(r.value);if(Tm(r))return r.filters.map(e=>yf(e)).join(",");{let e=r.filters.map(t=>yf(t)).join(",");return`${r.op}(${e})`}}function bD(r,e){return r instanceof be?(function(n,s){return s instanceof be&&n.op===s.op&&n.field.isEqual(s.field)&&cn(n.value,s.value)})(r,e):r instanceof ke?(function(n,s){return s instanceof ke&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&bD(a,s.filters[o]),!0):!1})(r,e):void ae(19439)}function AD(r,e){let t=r.filters.concat(e);return ke.create(t,r.op)}function vD(r){return r instanceof be?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ea(t.value)}`})(r):r instanceof ke?(function(t){return t.op.toString()+" {"+t.getFilters().map(vD).join(" ,")+"}"})(r):"Filter"}var wf=class extends be{constructor(e,t,n){super(e,t,n),this.key=te.fromName(n.referenceValue)}matches(e){let t=te.comparator(e.key,this.key);return this.matchesComparison(t)}},Df=class extends be{constructor(e,t){super(e,"in",t),this.keys=SD("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},If=class extends be{constructor(e,t){super(e,"not-in",t),this.keys=SD("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function SD(r,e){return(e.arrayValue?.values||[]).map(t=>te.fromName(t.referenceValue))}var Tf=class extends be{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Vr(t)&&Bu(t.arrayValue,this.value)}},Fl=class extends be{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Bu(this.value.arrayValue,t)}},bf=class extends be{constructor(e,t){super(e,"not-in",t)}matches(e){if(Bu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Bu(this.value.arrayValue,t)}},Af=class extends be{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Vr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Bu(this.value.arrayValue,n))}};/**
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
 */var li=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function iS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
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
 */var ge=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Ge(0,0))}static max(){return new r(new Ge(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Tt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,ge.min(),ge.min(),ge.min(),It.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ge.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ge.min(),ge.min(),It.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ge.min(),ge.min(),It.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ge.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Da=-1,hi=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function vf(r){return r.fields.find(e=>e.kind===2)}function xs(r){return r.fields.filter(e=>e.kind!==2)}hi.UNKNOWN_ID=-1;var zs=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ia=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,hn.min())}};function RD(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ge.fromTimestamp(n===1e9?new Ge(t+1,0):new Ge(t,n));return new hn(s,te.empty(),e)}function PD(r){return new hn(r.readTime,r.key,Da)}var hn=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ge.min(),te.empty(),Da)}static max(){return new r(ge.max(),te.empty(),Da)}};function bm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=te.comparator(r.documentKey,e.documentKey),t!==0?t:Ee(r.largestBatchId,e.largestBatchId))}/**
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
 */var Sf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function Rf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Sf(r,e,t,n,s,i,a)}function Ll(r){let e=he(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>yf(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),$h(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Ea(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Ea(n)).join(",")),e.Me=t}return e.Me}function Am(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!iS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!bD(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!tw(r.startAt,e.startAt)&&tw(r.endAt,e.endAt)}function er(r){return!!r.isCorePipeline}function vm(r){return!!r.path&&te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Vl(r,e){return r.filters.filter(t=>t instanceof be&&t.field.isEqual(e))}function nw(r,e,t){let n=cr,s=!0;for(let i of Vl(r,e)){let a=cr,o=!0;switch(i.op){case"<":case"<=":a=Xv(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=wm}zy({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];zy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function rw(r,e,t){let n=Hs,s=!0;for(let i of Vl(r,e)){let a=Hs,o=!0;switch(i.op){case">=":case">":a=Zv(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Dm}Wy({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];Wy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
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
 */var Bi=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function ND(r,e,t,n,s,i,a,o){return new Bi(r,e,t,n,s,i,a,o)}function $a(r){return new Bi(r)}function sw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function aS(r){return te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Sm(r){return r.collectionGroup!==null}function ca(r){let e=he(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Fe(rt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new li(i,n))}),t.has(rt.keyField().canonicalString())||e.Ne.push(new li(rt.keyField(),n))}return e.Ne}function Xt(r){let e=he(r);return e.Be||(e.Be=oS(e,ca(r))),e.Be}function oS(r,e){if(r.limitType==="F")return Rf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new li(s.field,i)});let t=r.endAt?new hr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new hr(r.startAt.position,r.startAt.inclusive):null;return Rf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Qh(r,e){let t=r.filters.concat([e]);return new Bi(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Ml(r,e,t){return new Bi(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function uS(r,e){return Am(Xt(r),Xt(e))&&r.limitType===e.limitType}function tu(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>vD(s)).join(", ")}]`),$h(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Ea(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Ea(s)).join(",")),`Target(${n})`})(Xt(r))}; limitType=${r.limitType})`}function Yh(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):te.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of ca(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=ew(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,ca(n),s)||n.endAt&&!(function(a,o,c){let l=ew(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,ca(n),s))})(r,e)}function Rm(r){return(e,t)=>{let n=!1;for(let s of ca(r)){let i=cS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function cS(r,e,t){let n=r.field.isKeyField()?te.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?Nt(c,l):ae(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ae(19790,{direction:r.dir})}}/**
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
 */var Pf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var tt,Re;function lS(r){switch(r){case H.OK:return ae(64938);case H.CANCELLED:case H.UNKNOWN:case H.DEADLINE_EXCEEDED:case H.RESOURCE_EXHAUSTED:case H.INTERNAL:case H.UNAVAILABLE:case H.UNAUTHENTICATED:return!1;case H.INVALID_ARGUMENT:case H.NOT_FOUND:case H.ALREADY_EXISTS:case H.PERMISSION_DENIED:case H.FAILED_PRECONDITION:case H.ABORTED:case H.OUT_OF_RANGE:case H.UNIMPLEMENTED:case H.DATA_LOSS:return!0;default:return ae(15467,{code:r})}}function OD(r){if(r===void 0)return Xe("GRPC error has no .code"),H.UNKNOWN;switch(r){case tt.OK:return H.OK;case tt.CANCELLED:return H.CANCELLED;case tt.UNKNOWN:return H.UNKNOWN;case tt.DEADLINE_EXCEEDED:return H.DEADLINE_EXCEEDED;case tt.RESOURCE_EXHAUSTED:return H.RESOURCE_EXHAUSTED;case tt.INTERNAL:return H.INTERNAL;case tt.UNAVAILABLE:return H.UNAVAILABLE;case tt.UNAUTHENTICATED:return H.UNAUTHENTICATED;case tt.INVALID_ARGUMENT:return H.INVALID_ARGUMENT;case tt.NOT_FOUND:return H.NOT_FOUND;case tt.ALREADY_EXISTS:return H.ALREADY_EXISTS;case tt.PERMISSION_DENIED:return H.PERMISSION_DENIED;case tt.FAILED_PRECONDITION:return H.FAILED_PRECONDITION;case tt.ABORTED:return H.ABORTED;case tt.OUT_OF_RANGE:return H.OUT_OF_RANGE;case tt.UNIMPLEMENTED:return H.UNIMPLEMENTED;case tt.DATA_LOSS:return H.DATA_LOSS;default:return ae(39323,{code:r})}}(Re=tt||(tt={}))[Re.OK=0]="OK",Re[Re.CANCELLED=1]="CANCELLED",Re[Re.UNKNOWN=2]="UNKNOWN",Re[Re.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Re[Re.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Re[Re.NOT_FOUND=5]="NOT_FOUND",Re[Re.ALREADY_EXISTS=6]="ALREADY_EXISTS",Re[Re.PERMISSION_DENIED=7]="PERMISSION_DENIED",Re[Re.UNAUTHENTICATED=16]="UNAUTHENTICATED",Re[Re.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Re[Re.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Re[Re.ABORTED=10]="ABORTED",Re[Re.OUT_OF_RANGE=11]="OUT_OF_RANGE",Re[Re.UNIMPLEMENTED=12]="UNIMPLEMENTED",Re[Re.INTERNAL=13]="INTERNAL",Re[Re.UNAVAILABLE=14]="UNAVAILABLE",Re[Re.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var En=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){rs(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return Yw(this.inner)}size(){return this.innerSize}};/**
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
 */var hS=new He(te.comparator);function at(){return hS}var kD=new He(te.comparator);function Ls(...r){let e=kD;for(let t of r)e=e.insert(t.key,t);return e}function xD(r){let e=kD;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function an(){return nu()}function FD(){return nu()}function nu(){return new En(r=>r.toString(),(r,e)=>r.isEqual(e))}var BS=new He(te.comparator),dS=new Fe(te.comparator);function we(...r){let e=dS;for(let t of r)e=e.add(t);return e}var fS=new Fe(Ee);function Pm(){return fS}/**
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
 */var pS=null;/**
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
 */function gS(){return new TextEncoder}/**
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
 */var mS=new Yn([4294967295,4294967295],0);function iw(r){let e=gS().encode(r),t=new Fd;return t.update(e),new Uint8Array(t.digest())}function aw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Yn([t,n],0),new Yn([s,i],0)]}var Nf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new js(`Invalid padding: ${t}`);if(n<0)throw new js(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new js(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new js(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Yn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Yn.fromNumber(n)));return s.compare(mS)===1&&(s=new Yn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=iw(e),[n,s]=aw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=iw(e),[n,s]=aw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},js=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var Ta=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,gu.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ge.min(),s,new He(Ee),at(),at(),we())}},gu=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,we(),we(),we())}};/**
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
 */var la=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},Gl=class{constructor(e,t){this.targetId=e,this.Ge=t}},Ul=class{constructor(e,t,n=Ve.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},Hl=class{constructor(e){this.targetId=e,this.je=0,this.ze=ow(),this.He=Ve.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=we(),t=we(),n=we();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ae(38017,{changeType:i})}}),new gu(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=ow()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,X(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},$o="WatchChangeAggregator",Of=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=at(),this.Et=fl(),this.ht=at(),this.Tt=fl(),this.Pt=new He(Ee)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ae(56790,{state:e.state})}else J($o,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return er(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:vm(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new te(er(i)?ve.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Tt.newNoDocument(a,ge.min()))}else X(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}pS?.o((function(h,d,p,E,g){let O={localCacheCount:h,existenceFilterCount:d.count,databaseId:p.database,projectId:p.projectId},V=d.unchangedNames;return V&&(O.bloomFilter={applied:g===0,hashCount:V?.hashCount??0,bitmapLength:V?.bits?.bitmap?.length??0,padding:V?.bits?.padding??0,mightContain:W=>E?.mightContain(W)??!1}),O})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=mn(n).toUint8Array()}catch(c){if(c instanceof Pl)return un("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Nf(a,s,i)}catch(c){return un(c instanceof js?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=er(o.target)?ve.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new te(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Tt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=we();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Ta(e,t,this.Pt,this.lt,this.ht,n);return this.lt=at(),this.Et=fl(),this.ht=at(),this.Tt=fl(),this.Pt=new He(Ee),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void J($o,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),er(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(er(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):J($o,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(J($o,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Hl(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Fe(Ee),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Fe(Ee),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||J($o,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Hl(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function fl(){return new He(te.comparator)}function ow(){return new He(te.comparator)}var CS={asc:"ASCENDING",desc:"DESCENDING"},ES={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},_S={and:"AND",or:"OR"},kf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function xf(r,e){return r.useProto3Json||$h(e)?e:{value:e}}function Ws(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Nm(r){let e=or(r);return new Ge(e.seconds,e.nanos)}function Ff(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Il(r,e){return Ws(r,e.toTimestamp())}function Vt(r){return X(!!r,49232),ge.fromTimestamp(Nm(r))}function Om(r,e){return Lf(r,e).canonicalString()}function Lf(r,e){let t=(function(s){return new ve(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function LD(r){let e=ve.fromString(r);return X(JD(e),10190,{key:e.toString()}),e}function mu(r,e){return Om(r.databaseId,e.path)}function Qs(r,e){let t=LD(e);if(t.get(1)!==r.databaseId.projectId)throw new Q(H.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new Q(H.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new te(GD(t))}function VD(r,e){return Om(r.databaseId,e)}function MD(r){let e=LD(r);return e.length===4?ve.emptyPath():GD(e)}function Vf(r){return new ve(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function GD(r){return X(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function uw(r,e,t){return{name:mu(r,e),fields:t.value.mapValue.fields}}function yS(r,e,t){let n=Qs(r,e.name),s=Vt(e.updateTime),i=e.createTime?Vt(e.createTime):ge.min(),a=new It({mapValue:{fields:e.fields}}),o=Tt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function wS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ae(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(X(h===void 0||typeof h=="string",58123),Ve.fromBase64String(h||"")):(X(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ve.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?H.UNKNOWN:OD(l.code);return new Q(h,l.message||"")})(a);t=new Ul(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=Qs(r,n.document.name),i=Vt(n.document.updateTime),a=n.document.createTime?Vt(n.document.createTime):ge.min(),o=new It({mapValue:{fields:n.document.fields}}),c=Tt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new la(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=Qs(r,n.document),i=n.readTime?Vt(n.readTime):ge.min(),a=Tt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new la([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=Qs(r,n.document),i=n.removedTargetIds||[];t=new la([],i,s,null)}else{if(!("filter"in e))return ae(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Pf(s,i),o=n.targetId;t=new Gl(o,a)}}return t}function jl(r,e){let t;if(e instanceof Hr)t={update:uw(r,e.key,e.value)};else if(e instanceof ci)t={delete:mu(r,e.key)};else if(e instanceof Cn)t={update:uw(r,e.key,e.data),updateMask:vS(e.fieldMask)};else{if(!(e instanceof kl))return ae(16599,{Lt:e.type});t={verify:mu(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof ai)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Mr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Gr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Ur)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof oi)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof ui)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw ae(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Il(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ae(27497)})(r,e.precondition)),t}function Mf(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?jt.updateTime(Vt(i.updateTime)):i.exists!==void 0?jt.exists(i.exists):jt.none()})(e.currentDocument):jt.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)X(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new ai;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new Mr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new Gr(h)}else"increment"in o?c=new Ur(a,o.increment):"minimum"in o?c=new oi(a,o.minimum):"maximum"in o?c=new ui(a,o.maximum):ae(16584,{proto:o});let l=rt.fromServerFormat(o.fieldPath);return new Cf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=Qs(r,e.update.name),i=new It({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Qt(l.map(h=>rt.fromServerFormat(h)))})(e.updateMask);return new Cn(s,i,a,t,n)}return new Hr(s,i,t,n)}if(e.delete){let s=Qs(r,e.delete);return new ci(s,t)}if(e.verify){let s=Qs(r,e.verify);return new kl(s,t)}return ae(1463,{proto:e})}function DS(r,e){return r&&r.length>0?(X(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Vt(s.updateTime):Vt(i);return a.isEqual(ge.min())&&(a=Vt(i)),new Ef(a,s.transformResults||[])})(t,e))):[]}function UD(r,e){return{documents:[VD(r,e.path)]}}function HD(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=VD(r,s);let i=(function(l){if(l.length!==0)return $D(ke.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(p){return{field:ra(p.field),direction:TS(p.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=xf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function jD(r){let e=MD(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){X(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let p=KD(d);return p instanceof ke&&Tm(p)?p.getFilters():[p]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(p=>(function(g){return new li(sa(g.field),(function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(p))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let p;return p=typeof d=="object"?d.value:d,$h(p)?null:p})(t.limit));let c=null;t.startAt&&(c=(function(d){let p=!!d.before,E=d.values||[];return new hr(E,p)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let p=!d.before,E=d.values||[];return new hr(E,p)})(t.endAt)),ND(e,s,a,i,o,"F",c,l)}function IS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ae(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function qD(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function KD(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=sa(t.unaryFilter.field);return be.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=sa(t.unaryFilter.field);return be.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=sa(t.unaryFilter.field);return be.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=sa(t.unaryFilter.field);return be.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ae(61313);default:return ae(60726)}})(r):r.fieldFilter!==void 0?(function(t){return be.create(sa(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ae(58110);default:return ae(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return ke.create(t.compositeFilter.filters.map(n=>KD(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ae(1026)}})(t.compositeFilter.op))})(r):ae(30097,{filter:r})}function TS(r){return CS[r]}function bS(r){return ES[r]}function AS(r){return _S[r]}function ra(r){return{fieldPath:r.canonicalString()}}function sa(r){return rt.fromServerFormat(r.fieldPath)}function $D(r){return r instanceof be?(function(t){if(t.op==="=="){if(yt(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NAN"}};if(Yt(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(yt(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NOT_NAN"}};if(Yt(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ra(t.field),op:bS(t.op),value:t.value}}})(r):r instanceof ke?(function(t){let n=t.getFilters().map(s=>$D(s));return n.length===1?n[0]:{compositeFilter:{op:AS(t.op),filters:n}}})(r):ae(54877,{filter:r})}function vS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function JD(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function zD(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Cu(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function ql(r){return{stringValue:r}}/**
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
 */function Xh(r){return new kf(r,!0)}/**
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
 */var ba=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Aa=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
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
 */var Fn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Q(H.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Ve.fromBase64String(e),t)}catch(n){throw new Q(H.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Ve.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(ju(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Fn._jsonSchemaVersion="firestore/bytes/1.0",Fn._jsonSchema={type:Ze("string",Fn._jsonSchemaVersion),bytes:Ze("string"),subtype:{...Ze("number"),optional:!0}};/**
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
 */var va=class{constructor(e){this.stringValue=e,this.value=Le.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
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
 */var di=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(H.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new rt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function WD(){return new di(da)}/**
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
 */var Sa=class{constructor(e){this._methodName=e}};/**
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
 */var rr=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(H.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(H.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ee(this._lat,e._lat)||Ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(ju(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};rr._jsonSchemaVersion="firestore/geoPoint/1.0",rr._jsonSchema={type:Ze("string",rr._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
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
 */var Ra=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var fi=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};fi.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var pi=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};pi.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var Et=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Et.UNAUTHENTICATED=new Et(null),Et.GOOGLE_CREDENTIALS=new Et("google-credentials-uid"),Et.FIRST_PARTY=new Et("first-party-uid"),Et.MOCK_USER=new Et("mock-user");/**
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
 */var on=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var Gf=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Kl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Et.UNAUTHENTICATED))}shutdown(){}};var $l=class{constructor(e){this.Qt=e,this.currentUser=Et.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){X(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new on;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new on,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new on)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(X(typeof n.accessToken=="string",31837,{Gt:n}),new Gf(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return X(e===null||typeof e=="string",2055,{jt:e}),new Et(e)}},Uf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Et.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Hf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Uf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Et.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Jl=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},zl=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Jt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){X(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return J("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,J("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Jl(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(X(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Jl(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function QD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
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
 */var jf=class{nn(e){}shutdown(){}};/**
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
 */var cw="ConnectivityMonitor",Wl=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){J(cw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){J(cw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var pl=null;function qf(){return pl===null?pl=(function(){return 268435456+Math.round(2147483648*Math.random())})():pl++,"0x"+pl.toString(16)}/**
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
 */var rf="RestConnection",SS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Kf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Nl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=qf(),o=this.An(e,t.toUriEncodedString());J(rf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=ms(l);return this.dn(e,o,c,n,h).then(d=>(J(rf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw un(rf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ka})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=SS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var $f=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var St="WebChannelConnection",Jo=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},Ql=class r extends Kf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Gd();Jo(e,Md.STAT_EVENT,t=>{t.stat===rl.PROXY?J(St,"STAT_EVENT: detected buffering proxy"):t.stat===rl.NOPROXY&&J(St,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=qf();return new Promise((o,c)=>{let l=new Ld;l.setWithCredentials(!0),l.listenOnce(Vd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Go.NO_ERROR:let d=l.getResponseJson();J(St,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case Go.TIMEOUT:J(St,`RPC '${e}' ${a} timed out`),c(new Q(H.DEADLINE_EXCEEDED,"Request time out"));break;case Go.HTTP_ERROR:let p=l.getStatus();if(J(St,`RPC '${e}' ${a} failed with status:`,p,"response text:",l.getResponseText()),p>0){let E=l.getResponseJson();Array.isArray(E)&&(E=E[0]);let g=E?.error;if(g&&g.status&&g.message){let O=(function(W){let ee=W.toLowerCase().replace(/_/g,"-");return Object.values(H).indexOf(ee)>=0?ee:H.UNKNOWN})(g.status);c(new Q(O,g.message))}else c(new Q(H.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new Q(H.UNAVAILABLE,"Connection failed."));break;default:ae(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{J(St,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);J(St,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=qf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");J(St,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,p=!1,E=new $f({mn:g=>{p?J(St,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||(J(St,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),J(St,`RPC '${e}' stream ${s} sending:`,g),h.send(g))},pn:()=>h.close()});return Jo(h,qi.EventType.OPEN,()=>{p||(J(St,`RPC '${e}' stream ${s} transport opened.`),E.Dn())}),Jo(h,qi.EventType.CLOSE,()=>{p||(p=!0,J(St,`RPC '${e}' stream ${s} transport closed`),E.Fn(),this.qn(h))}),Jo(h,qi.EventType.ERROR,g=>{p||(p=!0,un(St,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),E.Fn(new Q(H.UNAVAILABLE,"The operation could not be completed")))}),Jo(h,qi.EventType.MESSAGE,g=>{if(!p){let O=g.data[0];X(!!O,16349);let V=O,W=V?.error||V[0]?.error;if(W){J(St,`RPC '${e}' stream ${s} received error:`,W);let ee=W.status,Y=(function(fe){let A=tt[fe];if(A!==void 0)return OD(A)})(ee),de=W.message;ee==="NOT_FOUND"&&de.includes("database")&&de.includes("does not exist")&&de.includes(this.databaseId.database)&&un(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Y===void 0&&(Y=H.INTERNAL,de="Unknown error status: "+ee+" with message "+W.message),p=!0,E.Fn(new Q(Y,de)),h.close()}else J(St,`RPC '${e}' stream ${s} received:`,O),E.On(O)}}),r.Nn(),setTimeout(()=>{E.Cn()},0),E}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Ud()}};/**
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
 */function RS(r){return new Ql(r)}Ql.Bn=!1;var Yl=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&J("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var lw="PersistentStream",Xl=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Yl(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===H.RESOURCE_EXHAUSTED?(Xe(t.toString()),Xe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===H.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new Q(H.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return J(lw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(J(lw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Jf=class extends Xl{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=wS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ge.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?ge.min():a.readTime?Vt(a.readTime):ge.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Vf(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=er(c)?{pipelineQuery:qD(i,c)}:vm(c)?{documents:UD(i,c)}:{query:HD(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=Ff(i,a.resumeToken);let l=xf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(ge.min())>0){o.readTime=Ws(i,a.snapshotVersion.toTimestamp());let l=xf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=IS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Vf(this.serializer),t.removeTarget=e,this.Pr(t)}},zf=class extends Xl{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return X(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,X(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){X(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=DS(e.writeResults,e.commitTime),n=Vt(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Vf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>jl(this.serializer,n))};this.Pr(t)}};/**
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
 */var Wf=class{},Qf=class extends Wf{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new Q(H.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Lf(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(H.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Lf(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(H.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function PS(r,e,t,n){return new Qf(r,e,t,n)}/**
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
 */var NS="ComponentProvider",hw=new Map;function OS(r,e,t,n,s){return new df(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,QD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var Bw={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},YD=41943040,Ht=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};Ht.DEFAULT_COLLECTION_PERCENTILE=10,Ht.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ht.DEFAULT=new Ht(YD,Ht.DEFAULT_COLLECTION_PERCENTILE,Ht.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ht.DISABLED=new Ht(-1,0,0);/**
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
 */var Rt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Rt.Lr=-1;/**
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
 */var XD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Zl=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function is(r){if(r.code!==H.FAILED_PRECONDITION||r.message!==XD)throw r;J("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var L=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ae(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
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
 */var Wt="SimpleDb",eh=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new Ys(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new on,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new Ys(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=km(n.target.error);this.$r.reject(new Ys(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(J(Wt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Xf(t)}},jr=class r{static delete(e){return J(Wt,"Removing database:",e),Vs(xB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Cc())return!1;if(r.Qr())return!0;let e=Qe(),t=r.qr(e),n=0<t&&t<10,s=ZD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(Qe())===12.2&&Xe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(J(Wt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new Ys(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new Q(H.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new Q(H.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new Ys(e,a))},s.onupgradeneeded=i=>{J(Wt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{J(Wt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=eh.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),L.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(J(Wt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function ZD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Yf=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return Vs(this.Yr.delete())}},Ys=class extends Q{constructor(e,t){super(H.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function as(r){return r.name==="IndexedDbTransactionError"}var Xf=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(J(Wt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(J(Wt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Vs(n)}add(e){return J(Wt,"ADD",this.store.name,e,e),Vs(this.store.add(e))}get(e){return Vs(this.store.get(e)).next(t=>(t===void 0&&(t=null),J(Wt,"GET",this.store.name,e,t),t))}delete(e){return J(Wt,"DELETE",this.store.name,e),Vs(this.store.delete(e))}count(){return J(Wt,"COUNT",this.store.name),Vs(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new L((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new L((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){J(Wt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new L((n,s)=>{t.onerror=i=>{let a=km(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new L((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new Yf(o),l=t(o.primaryKey,o.value,c);if(l instanceof L){let h=l.catch(d=>(c.done(),L.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>L.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Vs(r){return new L((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=km(n.target.error);t(s)}})}var dw=!1;function km(r){let e=jr.qr(Qe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new Q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return dw||(dw=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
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
 */var fw="LruGarbageCollector",eI=1048576;function pw([r,e],[t,n]){let s=Ee(r,t);return s===0?Ee(e,n):s}var Zf=class{constructor(e){this.ui=e,this.buffer=new Fe(pw),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();pw(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},th=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){J(fw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){as(t)?J(fw,"Ignoring IndexedDB error during garbage collection: ",t):await is(t)}await this.Ti(3e5)})}},ep=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return L.resolve(Rt.Lr);let n=new Zf(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(Bw)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Bw):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),ta()<=Te.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function tI(r,e){return new ep(r,e)}/**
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
 */var kS="firestore.googleapis.com",gw=!0,nh=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(H.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=kS,this.ssl=gw}else this.host=e.host,this.ssl=e.ssl??gw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=YD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<eI)throw new Q(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Zw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=QD(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Q(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Q(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Q(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Q(H.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},xm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new nh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(H.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(H.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new nh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Kl;switch(n.type){case"firstParty":return new Hf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Q(H.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=hw.get(t);n&&(J(NS,"Removing Datastore"),hw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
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
 */var gi=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},ot=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new sr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ju(t,r._jsonSchema))return new r(e,n||null,new te(ve.fromString(t.referencePath)))}};ot._jsonSchemaVersion="firestore/documentReference/1.0",ot._jsonSchema={type:Ze("string",ot._jsonSchemaVersion),referencePath:Ze("string")};var sr=class r extends gi{constructor(e,t,n){super(e,t,$a(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ot(this.firestore,null,new te(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Ju(r,e,...t){if(r=$e(r),Xw("collection","path",e),r instanceof xm){let n=ve.fromString(e,...t);return My(n),new sr(r,null,n)}{if(!(r instanceof ot||r instanceof sr))throw new Q(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ve.fromString(e,...t));return My(n),new sr(r.firestore,null,n)}}function Ti(r,e,...t){if(r=$e(r),arguments.length===1&&(e=ha.newId()),Xw("doc","path",e),r instanceof xm){let n=ve.fromString(e,...t);return Vy(n),new ot(r,null,new te(n))}{if(!(r instanceof ot||r instanceof sr))throw new Q(H.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ve.fromString(e,...t));return Vy(n),new ot(r.firestore,r instanceof sr?r.converter:null,new te(n))}}/**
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
 */var Pa=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var Zt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ju(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new Q(H.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Zt._jsonSchemaVersion="firestore/vectorValue/1.0",Zt._jsonSchema={type:Ze("string",Zt._jsonSchemaVersion),vectorValues:Ze("object")};/**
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
 */var xS=/^__.*__$/,tp=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new Cn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Hr(e,this.data,t,this.fieldTransforms)}},rh=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new Cn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function nI(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ae(40011,{dataSource:r})}}var np=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return ih(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(nI(this.dataSource)&&xS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},rp=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Xh(e)}createContext(e,t,n,s=!1){return new np({dataSource:e,methodName:t,targetDoc:n,path:rt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Fm(r){let e=r._freezeSettings(),t=Xh(r._databaseId);return new rp(r._databaseId,!!e.ignoreUndefinedProperties,t)}function rI(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Lm("Data must be an object, but it was:",a,n);let o=oI(n,a),c,l;if(i.merge)c=new Qt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let p=Br(e,d,t);if(!a.contains(p))throw new Q(H.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);lI(h,p)||h.push(p)}c=new Qt(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new tp(new It(o),c,l)}var sh=class r extends Sa{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function sI(r,e,t,n){let s=r.createContext(1,e,t);Lm("Data must be an object, but it was:",s,n);let i=[],a=It.empty();rs(n,(c,l)=>{let h=Vm(e,c,t);l=$e(l);let d=s.childContextForFieldPath(h);if(l instanceof sh)i.push(h);else{let p=qr(l,d);p!=null&&(i.push(h),a.set(h,p))}});let o=new Qt(i);return new rh(a,o,s.fieldTransforms)}function iI(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[Br(e,n,t)],c=[s];if(i.length%2!=0)throw new Q(H.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)o.push(Br(e,i[p])),c.push(i[p+1]);let l=[],h=It.empty();for(let p=o.length-1;p>=0;--p)if(!lI(l,o[p])){let E=o[p],g=c[p];g=$e(g);let O=a.childContextForFieldPath(E);if(g instanceof sh)l.push(E);else{let V=qr(g,O);V!=null&&(l.push(E),h.set(E,V))}}let d=new Qt(l);return new rh(h,d,a.fieldTransforms)}function aI(r,e,t,n=!1){return qr(t,r.createContext(n?4:3,e))}function qr(r,e,t){if(cI(r=$e(r)))return Lm("Unsupported field value:",e,r),oI(r,e);if(r instanceof Sa)return(function(s,i){if(!nI(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=qr(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=$e(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Wh(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Ge.fromDate(s);return{timestampValue:Ws(i.serializer,o)}}if(s instanceof Ge){let o=new Ge(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ws(i.serializer,o)}}if(uI(s)){let o=Ge.fromInstant(s),c=new Ge(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:Ws(i.serializer,c)}}if(s instanceof rr)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Fn)return s.subtype===0?{bytesValue:Ff(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Ca]:{bytesValue:Ff(c,Ve.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof ot){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Om(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Zt)return(function(c,l){let h=c instanceof Zt?c.toArray():c;return{mapValue:{fields:{[Jh]:{stringValue:zh},[ri]:{arrayValue:{values:h.map(p=>{if(typeof p!="number")throw l.createError("VectorValues must only contain numeric values.");return Im(l.serializer,p)})}}}}}})(s,i);if(s instanceof Pa)return(function(c){return{mapValue:{fields:{[Pn]:{mapValue:{fields:{[ga]:{stringValue:c.pattern},[ma]:{stringValue:c.options}}}}}}}})(s);if(s instanceof ba)return(function(c){return{mapValue:{fields:{[si]:{stringValue:c.value}}}}})(s);if(s instanceof Ra)return(function(c){return{mapValue:{fields:{[ss]:ua(c.value)}}}})(s);if(s instanceof va)return(function(c){return{mapValue:{fields:{[ur]:{stringValue:c.stringValue}}}}})(s);if(s instanceof Aa)return(function(c){return{mapValue:{fields:{[nr]:{mapValue:{fields:{[lu]:ua(c.seconds),[hu]:ua(c.increment)}}}}}}})(s);if(s instanceof pi)return(function(){return{mapValue:{fields:{[ym]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof fi)return(function(){return{mapValue:{fields:{[Ku]:{nullValue:"NULL_VALUE"}}}}})();if(zD(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Hu(s)}`)})(r,e)}function oI(r,e){let t={};return Yw(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):rs(r,(n,s)=>{let i=qr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function uI(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function cI(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Ge||r instanceof rr||r instanceof Fn||r instanceof ot||r instanceof Sa||r instanceof Zt||r instanceof pi||r instanceof fi||r instanceof Ra||r instanceof va||r instanceof Pa||r instanceof ba||r instanceof Aa||uI(r)||zD(r))}function Lm(r,e,t){if(!cI(t)||!Uu(t)){let n=Hu(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Br(r,e,t){if((e=$e(e))instanceof di)return e._internalPath;if(typeof e=="string")return Vm(r,e);throw ih("Field path arguments must be of type string or ",r,!1,void 0,t)}var FS=new RegExp("[~\\*/\\[\\]]");function Vm(r,e,t){if(e.search(FS)>=0)throw ih(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new di(...e.split("."))._internalPath}catch{throw ih(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function ih(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new Q(H.INVALID_ARGUMENT,o+r+c)}function lI(r,e){return r.some(t=>t.isEqual(e))}function LS(r){return typeof r._readUserData=="function"}/**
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
 */var Ot=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=It.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&Uu(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=qr(a,t)??void 0),o&&n.set(rt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(Qw(n,(a,o)=>[rt.fromServerFormat(o),a!==void 0?qr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function VS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Uu(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function hI(r){return new Zt(r)}/**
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
 */function Z(r){let e;return r instanceof Ln?r:(e=Uu(r)?US(r):r instanceof Array?HS(r):BI(r,void 0),e)}function sf(r){if(r instanceof Ln)return r;if(r instanceof Zt)return Eu(r);if(Array.isArray(r))return Eu(hI(r));throw new Error("Unsupported value: "+typeof r)}function Zh(r){return aD(r)?MS(r):Z(r)}var Ln=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new j("add",[this,Z(e)],"add")}asBoolean(){if(this instanceof $r)return this;if(this instanceof mi)return new oh(this);if(this instanceof Kr)return new ap(this);if(this instanceof j)return new ah(this);throw new Q("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new j("subtract",[this,Z(e)],"subtract")}multiply(e){return new j("multiply",[this,Z(e)],"multiply")}divide(e){return new j("divide",[this,Z(e)],"divide")}mod(e){return new j("mod",[this,Z(e)],"mod")}equal(e){return new j("equal",[this,Z(e)],"equal").asBoolean()}notEqual(e){return new j("not_equal",[this,Z(e)],"notEqual").asBoolean()}lessThan(e){return new j("less_than",[this,Z(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new j("less_than_or_equal",[this,Z(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new j("greater_than",[this,Z(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new j("greater_than_or_equal",[this,Z(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>Z(s));return new j("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new j("array_contains",[this,Z(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new qs(e.map(Z),"arrayContainsAll"):e;return new j("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new qs(e.map(Z),"arrayContainsAny"):e;return new j("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new j("array_reverse",[this])}arrayLength(){return new j("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new qs(e.map(Z),"equalAny"):e;return new j("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new qs(e.map(Z),"notEqualAny"):e;return new j("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new j("exists",[this],"exists").asBoolean()}charLength(){return new j("char_length",[this],"charLength")}like(e){return new j("like",[this,Z(e)],"like").asBoolean()}regexContains(e){return new j("regex_contains",[this,Z(e)],"regexContains").asBoolean()}regexFind(e){return new j("regex_find",[this,Z(e)],"regexFind")}regexFindAll(e){return new j("regex_find_all",[this,Z(e)],"regexFindAll")}regexMatch(e){return new j("regex_match",[this,Z(e)],"regexMatch").asBoolean()}stringContains(e){return new j("string_contains",[this,Z(e)],"stringContains").asBoolean()}startsWith(e){return new j("starts_with",[this,Z(e)],"startsWith").asBoolean()}endsWith(e){return new j("ends_with",[this,Z(e)],"endsWith").asBoolean()}toLower(){return new j("to_lower",[this],"toLower")}toUpper(){return new j("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(Z(e)),new j("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(Z(e)),new j("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(Z(e)),new j("rtrim",t,"rtrim")}type(){return new j("type",[this])}isType(e){return new j("is_type",[this,Eu(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(Z);return new j("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new j("string_index_of",[this,Z(e)],"stringIndexOf")}stringRepeat(e){return new j("string_repeat",[this,Z(e)],"stringRepeat")}stringReplaceAll(e,t){return new j("string_replace_all",[this,Z(e),Z(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new j("string_replace_one",[this,Z(e),Z(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(Z);return new j("concat",[this,...n],"concat")}reverse(){return new j("reverse",[this],"reverse")}arrayFilter(e,t){return new j("array_filter",[this,Z(e),t],"arrayFilter")}arrayTransform(e,t){return new j("array_transform",[this,Z(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new j("array_transform",[this,Z(e),Z(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,Z(e)];return t!==void 0&&n.push(Z(t)),new j("array_slice",n,"arraySlice")}arrayFirst(){return new j("array_first",[this],"arrayFirst")}arrayFirstN(e){return new j("array_first_n",[this,Z(e)],"arrayFirstN")}arrayLast(){return new j("array_last",[this],"arrayLast")}arrayLastN(e){return new j("array_last_n",[this,Z(e)],"arrayLastN")}arrayMaximum(){return new j("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new j("maximum_n",[this,Z(e)],"arrayMaximumN")}arrayMinimum(){return new j("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new j("minimum_n",[this,Z(e)],"arrayMinimumN")}arrayIndexOf(e){return new j("array_index_of",[this,Z(e),Z("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new j("array_index_of",[this,Z(e),Z("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new j("array_index_of_all",[this,Z(e)],"arrayIndexOfAll")}byteLength(){return new j("byte_length",[this],"byteLength")}ceil(){return new j("ceil",[this])}floor(){return new j("floor",[this])}abs(){return new j("abs",[this])}exp(){return new j("exp",[this])}mapGet(e){return new j("map_get",[this,Eu(e)],"mapGet")}mapSet(e,t,...n){let s=[this,Z(e),Z(t),...n.map(Z)];return new j("map_set",s,"mapSet")}mapKeys(){return new j("map_keys",[this],"mapKeys")}mapValues(){return new j("map_values",[this],"mapValues")}mapEntries(){return new j("map_entries",[this],"mapEntries")}getField(e){return new j("get_field",[this,Z(e)],"get_field")}count(){return zt._create("count",[this],"count")}sum(){return zt._create("sum",[this],"sum")}average(){return zt._create("average",[this],"average")}minimum(){return zt._create("minimum",[this],"minimum")}maximum(){return zt._create("maximum",[this],"maximum")}first(){return zt._create("first",[this],"first")}last(){return zt._create("last",[this],"last")}arrayAgg(){return zt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return zt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return zt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new j("maximum",[this,...n.map(Z)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new j("minimum",[this,...n.map(Z)],"minimum")}vectorLength(){return new j("vector_length",[this],"vectorLength")}cosineDistance(e){return new j("cosine_distance",[this,sf(e)],"cosineDistance")}dotProduct(e){return new j("dot_product",[this,sf(e)],"dotProduct")}euclideanDistance(e){return new j("euclidean_distance",[this,sf(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new j("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new j("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new j("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new j("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new j("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new j("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new j("timestamp_add",[this,Z(e),Z(t)],"timestampAdd")}timestampSubtract(e,t){return new j("timestamp_subtract",[this,Z(e),Z(t)],"timestampSubtract")}timestampDiff(e,t){return new j("timestamp_diff",[this,Zh(e),Z(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new j("timestamp_extract",n,"timestampExtract")}documentId(){return new j("document_id",[this],"documentId")}parent(){return new j("parent",[this],"parent")}substring(e,t){let n=Z(e);return new j("substring",t===void 0?[this,n]:[this,n,Z(t)],"substring")}arrayGet(e){return new j("array_get",[this,Z(e)],"arrayGet")}isError(){return new j("is_error",[this],"isError").asBoolean()}ifError(e){let t=new j("if_error",[this,Z(e)],"ifError");return e instanceof $r?t.asBoolean():t}isAbsent(){return new j("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new j("map_remove",[this,Z(e)],"mapRemove")}mapMerge(e,...t){let n=Z(e),s=t.map(Z);return new j("map_merge",[this,n,...s],"mapMerge")}pow(e){return new j("pow",[this,Z(e)])}trunc(e){return e===void 0?new j("trunc",[this]):new j("trunc",[this,Z(e)],"trunc")}round(e){return e===void 0?new j("round",[this]):new j("round",[this,Z(e)],"round")}collectionId(){return new j("collection_id",[this])}length(){return new j("length",[this])}ln(){return new j("ln",[this])}sqrt(){return new j("sqrt",[this])}stringReverse(){return new j("string_reverse",[this])}ifAbsent(e){return new j("if_absent",[this,Z(e)],"ifAbsent")}ifNull(e){return new j("if_null",[this,Z(e)],"ifNull")}coalesce(e,...t){return new j("coalesce",[this,Z(e),...t.map(Z)],"coalesce")}join(e){return new j("join",[this,Z(e)],"join")}log10(){return new j("log10",[this])}arraySum(){return new j("sum",[this])}split(e){return new j("split",[this,Z(e)])}timestampTruncate(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new j("timestamp_trunc",n)}ascending(){return jS(this)}descending(){return qS(this)}as(e){return new ip(this,e,"as")}},zt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new sp(this,e,"as")}over(e){return new up(this.name,this.params,new op(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},sp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},ip=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},qs=class extends Ln{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Kr=class extends Ln{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new j("geo_distance",[this,Z(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function MS(r){return GS(r,"field")}function GS(r,e){return new Kr(typeof r=="string"?da===r?WD()._internalPath:Br("field",r):r._internalPath,e)}var mi=class r extends Ln{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return X(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,VS(this._protoValue)||(this._protoValue=qr(this.value,e))}};function Eu(r,e){return BI(r,"constant")}function BI(r,e){let t=new mi(r,e);return typeof r=="boolean"?new oh(t):t}var j=class extends Ln{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Ot({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},$r=class r extends Ln{get _methodName(){return this._expr._methodName}countIf(){return zt._create("count_if",[this],"countIf")}not(){return new j("not",[this],"not").asBoolean()}conditional(e,t){return new j("conditional",[this,e,t],"conditional")}ifError(e){let t=Z(e),n=new j("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},ah=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Function"}},oh=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},ap=class extends $r{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function US(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Eu(n)),t.push(Z(s))}return new j("map",t,"map")}function HS(r){return(function(t,n){return new j("array",t.map(s=>Z(s)),n)})(r,"array")}function jS(r){return new _u(Zh(r),"ascending","ascending")}function qS(r){return new _u(Zh(r),"descending","descending")}var _u=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:ql(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function af(r){return r instanceof Ln}var op=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Zh),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(af(t.preceding)&&t.preceding._readUserData(e),af(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=ql(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Wh(e,t);if(aD(t))return ql(t);if(af(t))return t._toProto(e);throw new Q("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},up=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new cp(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},cp=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var Mt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},uh=class extends Mt{get _name(){return"add_fields"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Cu(e,this.fields)]}}_readUserData(e){super._readUserData(e),zr(this.fields,e)}};var ch=class extends Mt{get _name(){return"aggregate"}get _optionsUtil(){return new Ot({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Cu(e,this.accumulators),Cu(e,this.groups)]}}_readUserData(e){super._readUserData(e),zr(this.groups,e),zr(this.accumulators,e)}},lh=class extends Mt{get _name(){return"distinct"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Cu(e,this.groups)]}}_readUserData(e){super._readUserData(e),zr(this.groups,e)}},Ci=class extends Mt{get _name(){return"collection"}get _optionsUtil(){return new Ot({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=KS(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ei=class extends Mt{get _name(){return"collection_group"}get _optionsUtil(){return new Ot({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Na=class extends Mt{get _name(){return"database"}get _optionsUtil(){return new Ot({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Oa=class extends Mt{get _name(){return"documents"}get _optionsUtil(){return new Ot({})}constructor(e,t){if(super(t),!e||e.length===0)throw new Q(H.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new Q(H.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var ka=class extends Mt{get _name(){return"where"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),zr(this.condition,e)}};var Jr=class extends Mt{get _name(){return"limit"}get _optionsUtil(){return new Ot({})}constructor(e,t){X(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Wh(e,this.limit)]}}},hh=class extends Mt{get _name(){return"offset"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Wh(e,this.offset)]}}},lp=class extends Mt{get _name(){return"select"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Cu(e,this.selections)]}}_readUserData(e){super._readUserData(e),zr(this.selections,e)}},xa=class extends Mt{get _name(){return"sort"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),zr(this.orderings,e)}};var hp=class r extends Mt{get _name(){return"replace_with"}get _optionsUtil(){return new Ot({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),ql(r.Si)]}}_readUserData(e){super._readUserData(e),zr(this.map,e)}};hp.Si="full_replace";function KS(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function zr(r,e){return LS(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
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
var Dt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return zu(this)}getPipelineCollectionGroup(){return Mm(this)}getPipelineCollectionId(){return dI(this)}getPipelineDocuments(){return Bh(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==lh.name&&s._name!==ch.name||(n="keyless"),s._name===lp.name&&n==="exact"&&(n="augmented"),s._name===uh.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return ir(this)}};function ir(r){let e=r.stages[0];return e instanceof Ci||e instanceof Ei||e instanceof Na||e instanceof Oa?e._name:"unknown"}function zu(r){if(ir(r)==="collection")return r.stages[0].gi}function Mm(r){if(ir(r)==="collection_group")return r.stages[0].collectionId}function dI(r){switch(ir(r)){case"collection":return ve.fromString(zu(r)).lastSegment();case"collection_group":return Mm(r);default:return}}function Bh(r){if(ir(r)==="documents")return r.stages[0].yi}var R=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",cr)}static newValue(e){return Yt(e)?new r("NULL",cr):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):Nn(e)?new r("INT",e):On(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Vr(e)?new r("ARRAY",e):gf(e)?new r("VECTOR",e):Js(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function ru(r){if(!r.Li())return r.value}function fI(r){return r instanceof $r?r._expr:r}function me(r){if((r=fI(r))instanceof Kr)return new Bp(r);if(r instanceof mi)return new dp(r);if(r instanceof qs)return new fp(r);if(r instanceof j){if(r.name==="add")return new pp(r);if(r.name==="subtract")return new gp(r);if(r.name==="multiply")return new mp(r);if(r.name==="divide")return new Cp(r);if(r.name==="mod")return new Ep(r);if(r.name==="and")return new _p(r);if(r.name==="equal")return new Op(r);if(r.name==="not_equal")return new kp(r);if(r.name==="less_than")return new xp(r);if(r.name==="less_than_or_equal")return new Fp(r);if(r.name==="greater_than")return new Lp(r);if(r.name==="greater_than_or_equal")return new Vp(r);if(r.name==="array_concat")return new Mp(r);if(r.name==="array_reverse")return new Gp(r);if(r.name==="array_contains")return new Up(r);if(r.name==="array_contains_all")return new Hp(r);if(r.name==="array_contains_any")return new jp(r);if(r.name==="array_length")return new qp(r);if(r.name==="array_element")return new Kp(r);if(r.name==="equal_any")return new dh(r);if(r.name==="not_equal_any")return new Dp(r);if(r.name==="is_nan")return new Ip(r);if(r.name==="is_not_nan")return new Tp(r);if(r.name==="is_null")return new bp(r);if(r.name==="is_not_null")return new Ap(r);if(r.name==="is_error")return new vp(r);if(r.name==="exists")return new Sp(r);if(r.name==="not")return new Fa(r);if(r.name==="or")return new yp(r);if(r.name==="xor")return new wp(r);if(r.name==="conditional")return new Rp(r);if(r.name==="maximum")return new Pp(r);if(r.name==="minimum")return new Np(r);if(r.name==="reverse")return new $p(r);if(r.name==="replace_first")return new Jp(r);if(r.name==="replace_all")return new zp(r);if(r.name==="char_length")return new Wp(r);if(r.name==="byte_length")return new Qp(r);if(r.name==="like")return new Yp(r);if(r.name==="regex_contains")return new Xp(r);if(r.name==="regex_match")return new Zp(r);if(r.name==="string_contains")return new eg(r);if(r.name==="starts_with")return new tg(r);if(r.name==="ends_with")return new ng(r);if(r.name==="to_lower")return new rg(r);if(r.name==="to_upper")return new sg(r);if(r.name==="trim")return new ig(r);if(r.name==="string_concat")return new ag(r);if(r.name==="map_get")return new og(r);if(r.name==="cosine_distance")return new ug(r);if(r.name==="dot_product")return new cg(r);if(r.name==="euclidean_distance")return new lg(r);if(r.name==="vector_length")return new hg(r);if(r.name==="unix_micros_to_timestamp")return new Bg(r);if(r.name==="timestamp_to_unix_micros")return new pg(r);if(r.name==="unix_millis_to_timestamp")return new dg(r);if(r.name==="timestamp_to_unix_millis")return new gg(r);if(r.name==="unix_seconds_to_timestamp")return new fg(r);if(r.name==="timestamp_to_unix_seconds")return new mg(r);if(r.name==="timestamp_add")return new Cg(r);if(r.name==="timestamp_subtract")return new Eg(r)}throw new Error(`Unknown Expr : ${r}`)}var Bp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===da)return R.newValue({referenceValue:mu(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return R.newValue({timestampValue:Il(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return R.newValue({timestampValue:Il(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Kh(n)?R.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Il(i.serializer,ge.fromTimestamp(fa(a)))};if(i.serverTimestampBehavior==="previous"){let o=qu(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):R.newValue(n):R.Ni()}},dp=class{constructor(e){this.expr=e}evaluate(e,t){return R.newValue(this.expr._getValue())}},fp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>me(s).evaluate(e,t));return n.some(s=>s.Li())?R.Mi():R.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function bt(r){return On(r)?Number(r.doubleValue):Number(r.integerValue)}function Vn(r){return BigInt(r.integerValue)}var $S=BigInt("0x7fffffffffffffff"),JS=-BigInt("0x8000000000000000"),_i=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length>=2,24778);let n=me(this.expr.params[0]).evaluate(e,t),s=me(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=me(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return R.Mi();if(e.$i()||t.$i())return R.Bi();let n=e.value,s=t.value;if(!On(n)&&!Nn(n)||!On(s)&&!Nn(s))return R.Mi();if(On(n)||On(s)){let i=this.ki(n,s);return i?R.newValue(i):R.Mi()}if(Nn(n)&&Nn(s)){let i=this.Qi(n,s);return i===void 0?R.Mi():typeof i=="number"?R.newValue({doubleValue:i}):i<JS||i>$S?R.Mi():R.newValue({integerValue:`${i}`})}return R.Mi()}};function dr(r,e){return st(r)!==st(e)?"TYPE_MISMATCH":yt(r)||yt(e)?"NOT_EQ":Yt(r)&&Yt(e)?"EQ":Yt(r)||Yt(e)?"NULL":Vr(r)&&Vr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(dr(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ae(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):gf(r)&&gf(e)||Js(r)&&Js(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(ni(i)!==ni(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(dr(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return cn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var pp=class extends _i{Qi(e,t){return Vn(e)+Vn(t)}ki(e,t){return{doubleValue:bt(e)+bt(t)}}},gp=class extends _i{constructor(e){super(e),this.expr=e}Qi(e,t){return Vn(e)-Vn(t)}ki(e,t){return{doubleValue:bt(e)-bt(t)}}},mp=class extends _i{constructor(e){super(e),this.expr=e}Qi(e,t){return Vn(e)*Vn(t)}ki(e,t){return{doubleValue:bt(e)*bt(t)}}},Cp=class extends _i{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Vn(t);if(n!==BigInt(0))return Vn(e)/n}ki(e,t){let n=bt(t);return n===0?{doubleValue:pa(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:bt(e)/n}}},Ep=class extends _i{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Vn(t);if(n!==BigInt(0))return Vn(e)%n}ki(e,t){let n=bt(t);if(n!==0)return{doubleValue:bt(e)%n}}},_p=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return R.newValue(_t);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(qt)}},Fa=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,9634);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return R.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return R.Bi();default:return R.Mi()}}},yp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return R.newValue(qt);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(_t)}},wp=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return R.Mi()}}return s?R.Bi():R.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},dh=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,55094);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();for(let a of i.value?.arrayValue?.values??[])switch(Yt(s.value)&&Yt(a)?"EQ":dr(s.value,a)){case"EQ":return R.newValue(qt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(44608,{value:s.value,candidate:a})}return n?R.Bi():R.newValue(_t)}},Dp=class{constructor(e){this.expr=e}evaluate(e,t){return new Fa(new j("not",[new j("equal_any",this.expr.params)])).evaluate(e,t)}},Ip=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,23322);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return R.newValue(_t);case"DOUBLE":return R.newValue({booleanValue:isNaN(bt(n.value))});case"NULL":return R.Bi();default:return R.Mi()}}},Tp=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,50406),new Fa(new j("not",[new j("is_nan",this.expr.params)])).evaluate(e,t)}},bp=class{constructor(e){this.expr=e}evaluate(e,t){switch(X(this.expr.params.length===1,23123),me(this.expr.params[0]).evaluate(e,t).type){case"NULL":return R.newValue(qt);case"UNSET":case"ERROR":return R.Mi();default:return R.newValue(_t)}}},Ap=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,23167),new Fa(new j("not",[new j("is_null",this.expr.params)])).evaluate(e,t)}},vp=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,5228),me(this.expr.params[0]).evaluate(e,t).type==="ERROR"?R.newValue(qt):R.newValue(_t)}},Sp=class{constructor(e){this.expr=e}evaluate(e,t){switch(X(this.expr.params.length===1,6877),me(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return R.Mi();case"UNSET":return R.newValue(_t);default:return R.newValue(qt)}}},Rp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===3,11706);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?me(this.expr.params[1]).evaluate(e,t):me(this.expr.params[2]).evaluate(e,t);case"NULL":return me(this.expr.params[2]).evaluate(e,t);default:return R.Mi()}}},Pp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>me(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Nt(i.value,s.value)>0?i:s}return s===void 0?R.Bi():s}},Np=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>me(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Nt(i.value,s.value)<0?i:s}return s===void 0?R.Bi():s}},Wr=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return R.Mi()}let s=me(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return R.Mi()}return this.Wi(n,s)}},Op=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return R.newValue(qt);if(e.$i()||t.$i()||yt(e.value)||yt(t.value)||st(e.value)!==st(t.value))return R.newValue(_t);switch(dr(e.value,t.value)){case"EQ":return R.newValue(qt);case"NOT_EQ":return R.newValue(_t);case"NULL":return R.Bi();default:ae(44615,{left:e,right:t})}}},kp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(dr(e.value,t.value)){case"EQ":return R.newValue(_t);case"NOT_EQ":case"TYPE_MISMATCH":return R.newValue(qt);case"NULL":return R.Bi();default:ae(44614,{left:e,right:t})}}},xp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||yt(e.value)||yt(t.value)?R.newValue(_t):R.newValue({booleanValue:Nt(e.value,t.value)<0})}},Fp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||yt(e.value)||yt(t.value)?R.newValue(_t):dr(e.value,t.value)==="EQ"?R.newValue(qt):R.newValue({booleanValue:Nt(e.value,t.value)<0})}},Lp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||yt(e.value)||yt(t.value)?R.newValue(_t):R.newValue({booleanValue:Nt(e.value,t.value)>0})}},Vp=class extends Wr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||yt(e.value)||yt(t.value)?R.newValue(_t):dr(e.value,t.value)==="EQ"?R.newValue(qt):R.newValue({booleanValue:Nt(e.value,t.value)>0})}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,216);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return R.newValue({arrayValue:{values:[...s].reverse()}})}default:return R.Mi()}}},Up=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===2,52884),new dh(new j("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,1392);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(Yt(c)&&Yt(h)?"EQ":dr(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(44613,{value:h,search:c})}if(l)break}if(!l)return R.newValue(_t)}return R.newValue(qt)}},jp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,2680);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(Yt(c)&&Yt(l)?"EQ":dr(c,l)){case"EQ":return R.newValue(qt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ae(60403,{value:c,search:l})}return n?R.Bi():R.newValue(_t)}},qp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,38605);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":return R.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return R.Mi()}}},Kp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},$p=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,1508);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Ve.fromBase64String(s).toUint8Array();return i.reverse(),R.newValue({bytesValue:Ve.fromUint8Array(i).toBase64()})}return R.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return R.newValue({stringValue:a.join("")})}default:return R.Mi()}}},Jp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},zp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Wp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,19400);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}default:return R.Mi()}}},Qp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,8486);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?R.newValue({integerValue:Ve.fromBase64String(s).toUint8Array().length}):R.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}case"NULL":return R.Bi();default:return R.Mi()}}},Qr=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}return n?R.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Yp=class extends Qr{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=dl.compile(n);return R.newValue({booleanValue:s.matches(e)})}catch(n){return un(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),R.Mi()}}},Xp=class extends Qr{Gi(e,t){try{let n=dl.compile(t);return R.newValue({booleanValue:n.test(e)})}catch{return un(`Invalid regex pattern found in regex_contains: ${t}, returning error`),R.Mi()}}},Zp=class extends Qr{Gi(e,t){try{return R.newValue({booleanValue:dl.compile(t).matches(e)})}catch{return un(`Invalid regex pattern found in regex_match: ${t}, returning error`),R.Mi()}}},eg=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.includes(t)})}},tg=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.startsWith(t)})}},ng=class extends Qr{Gi(e,t){return R.newValue({booleanValue:e.endsWith(t)})}},rg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,29079);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return R.Bi();default:return R.Mi()}}},sg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,60487);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return R.Bi();default:return R.Mi()}}},ig=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,28544);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return R.Bi();default:return R.Mi()}}},ag=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>me(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return R.Mi()}return i?R.Bi():R.newValue({stringValue:s})}},og=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,4483);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return R.Ni();case"MAP":break;default:return R.Mi()}let s=me(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return R.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?R.Ni():R.newValue(i)}},yu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=mf(s.value),o=mf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return R.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?R.Mi():R.newValue({doubleValue:c})}},ug=class extends yu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!lr(n[l])||!lr(s[l]))return;let h=bt(n[l]),d=bt(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},cg=class extends yu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!lr(n[a])||!lr(s[a]))return;i+=bt(n[a])*bt(s[a])}return i}},lg=class extends yu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!lr(n[a])||!lr(s[a]))return;let o=bt(n[a]),c=bt(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},hg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,39044);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=mf(n.value);return R.newValue({integerValue:s?.values?.length??0})}case"NULL":return R.Bi();default:return R.Mi()}}},wu=BigInt(-62135596800),Du=BigInt(253402300799),fh=BigInt(1e3),kr=BigInt(1e6),zS=wu*fh,WS=Du*fh+BigInt(999),QS=wu*kr,YS=Du*kr+BigInt(999999);function Gm(r){return r>=QS&&r<=YS}function pI(r){return r>=wu&&r<=Du}function Iu(r,e){let t=BigInt(r);return!(t<wu||t>Du)&&!(e<0||e>=1e9)&&(t!==wu||e===0)&&!(t===Du&&e>999999999)}function gI(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Um(r){return BigInt(r.seconds)*kr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Tu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return R.Bi();default:return R.Mi()}}},Bg=class extends Tu{toTimestamp(e){if(!Gm(e))return R.Mi();let t=Number(e/kr),n=Number(e%kr*BigInt(1e3)),s=gI(t,n);return t=s.seconds,n=s.nanos,Iu(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},dg=class extends Tu{toTimestamp(e){if(!(function(a){return a>=zS&&a<=WS})(e))return R.Mi();let t=Number(e/fh),n=Number(e%fh*BigInt(1e6)),s=gI(t,n);return t=s.seconds,n=s.nanos,Iu(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},fg=class extends Tu{toTimestamp(e){if(!pI(e))return R.Mi();let t=Number(e);return R.newValue({timestampValue:{seconds:t,nanos:0}})}},bu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return R.Bi();default:return R.Mi()}let s=Nm(n.value.timestampValue);return Iu(s.seconds,s.nanoseconds)?this.zi(s):R.Mi()}},pg=class extends bu{zi(e){let t=Um(e);return Gm(t)?R.newValue({integerValue:`${t.toString()}`}):R.Mi()}},gg=class extends bu{zi(e){let t=Um(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?R.newValue({integerValue:n.toString()}):R.newValue({integerValue:(n-BigInt(1)).toString()})}},mg=class extends bu{zi(e){let t=BigInt(e.seconds);return pI(t)?R.newValue({integerValue:t.toString()}):R.Mi()}},ph=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return R.Mi()}let i=me(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(ee){switch(ee){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return R.Mi();break;case"NULL":n=!0;break;default:return R.Mi()}let o=me(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return R.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return R.Mi()}catch(W){return un(`Error during timestamp arithmetic: ${W}`),R.Mi()}let h=Nm(s.value.timestampValue);if(!Iu(h.seconds,h.nanoseconds))return R.Mi();let d=Um(h),p=this.Ji(d,l);if(!Gm(p))return R.Mi();let E=Number(p/kr),g=p%kr,O=Number((g<0?g+kr:g)*BigInt(1e3)),V=g<0?E-1:E;return Iu(V,O)?R.newValue({timestampValue:{seconds:V,nanos:O}}):R.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Cg=class extends ph{Ji(e,t){return e+t}},Eg=class extends ph{Ji(e,t){return e-t}};/**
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
 */function Au(r){if((r=fI(r))instanceof Kr)return`fld(${r.fieldName})`;if(r instanceof mi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof ot?`ref(${t.path})`:t instanceof Zt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof j)return`fn(${r.name},[${r.params.map(Au).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Au).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function XS(r){if(r instanceof uh)return`${r._name}(${gl(r.fields)})`;if(r instanceof ch){let e=`${r._name}(${gl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${gl(r.groups)})`),e}if(r instanceof lh)return`${r._name}(${gl(r.groups)})`;if(r instanceof Ci)return`${r._name}(${r.gi})`;if(r instanceof Ei)return`${r._name}(${r.collectionId})`;if(r instanceof Na)return`${r._name}()`;if(r instanceof Oa)return`${r._name}(${r.yi.sort()})`;if(r instanceof ka)return`${r._name}(${Au(r.condition)})`;if(r instanceof Jr)return`${r._name}(${r.limit})`;if(r instanceof xa)return`${r._name}(${(function(t){return t.map(n=>`${Au(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function gl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Au(t)}`).join(",")}`}function ar(r){return r.stages.map(e=>XS(e)).join("|")}function mI(r,e){return ar(r)===ar(e)}function ze(r){return r instanceof Dt}function mw(r){return ze(r)?ar(r):tu(r)}function CI(r){return ze(r)?ar(r):(function(t){return`${Ll(Xt(t))}|lt:${t.limitType}`})(r)}function eB(r,e){return r instanceof Dt&&e instanceof Dt?mI(r,e):!(r instanceof Dt&&!(e instanceof Dt)||!(r instanceof Dt)&&e instanceof Dt)&&uS(r,e)}function tB(r){return er(r)?ar(r):Ll(r)}function Hm(r,e){return r instanceof Dt&&e instanceof Dt?mI(r,e):!(r instanceof Dt&&!(e instanceof Dt)||!(r instanceof Dt)&&e instanceof Dt)&&Am(r,e)}/**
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
 */var vu=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&rS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=eu(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=eu(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=FD();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=DD(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(ge.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),we())}isEqual(e){return this.batchId===e.batchId&&Ba(this.mutations,e.mutations,(t,n)=>Yy(t,n))&&Ba(this.baseMutations,e.baseMutations,(t,n)=>Yy(t,n))}},_g=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){X(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return BS})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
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
 */var gh="";function Pt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Cw(e)),e=ZS(r.get(t),e);return Cw(e)}function ZS(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case gh:t+="";break;default:t+=i}}return t}function Cw(r){return r+gh+""}function kn(r){let e=r.length;if(X(e>=2,64408,{path:r}),e===2)return X(r.charAt(0)===gh&&r.charAt(1)==="",56145,{path:r}),ve.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(gh,i);switch((a<0||a>t)&&ae(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:ae(61167,{path:r})}i=a+2}return new ve(n)}/**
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
 */var Fs="remoteDocuments",Wu="owner",Wi="owner",Su="mutationQueues",eR="userId",gn="mutations",Ew="batchId",Ks="userMutationsIndex",_w=["userId","batchId"];/**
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
 */function Tl(r,e){return[r,Pt(e)]}function EI(r,e,t){return[r,Pt(e),t]}var tR={},La="documentMutations",mh="remoteDocumentsV14",nR=["prefixPath","collectionGroup","readTime","documentId"],bl="documentKeyIndex",rR=["prefixPath","collectionGroup","documentId"],_I="collectionGroupIndex",sR=["collectionGroup","readTime","prefixPath","documentId"],Ru="remoteDocumentGlobal",yg="remoteDocumentGlobalKey",Va="targets",yI="queryTargetsIndex",iR=["canonicalId","targetId"],Ma="targetDocuments",aR=["targetId","path"],jm="documentTargetsIndex",oR=["path","targetId"],Ch="targetGlobalKey",Xs="targetGlobal",Pu="collectionParents",uR=["collectionId","parent"],Ga="clientMetadata",cR="clientId",nB="bundles",lR="bundleId",rB="namedQueries",hR="name",qm="indexConfiguration",BR="indexId",wg="collectionGroupIndex",dR="collectionGroup",su="indexState",fR=["indexId","uid"],wI="sequenceNumberIndex",pR=["uid","sequenceNumber"],iu="indexEntries",gR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],DI="documentKeyIndex",mR=["indexId","uid","orderedDocumentKey"],sB="documentOverlays",CR=["userId","collectionPath","documentId"],Dg="collectionPathOverlayIndex",ER=["userId","collectionPath","largestBatchId"],II="collectionGroupOverlayIndex",_R=["userId","collectionGroup","largestBatchId"],Km="globals",yR="name",TI=[Su,gn,La,Fs,Va,Wu,Xs,Ma,Ga,Ru,Pu,nB,rB],wR=[...TI,sB],bI=[Su,gn,La,mh,Va,Wu,Xs,Ma,Ga,Ru,Pu,nB,rB,sB],AI=bI,$m=[...AI,qm,su,iu],DR=$m,vI=[...$m,Km],IR=vI;/**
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
 */function SI(r,e,t){let n=r.store(gn),s=r.store(La),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,p)=>(o++,p.delete()));i.push(c.next(()=>{X(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=EI(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return L.waitFor(i).next(()=>l)}function Eh(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw ae(14731);e=r.noDocument}return JSON.stringify(e).length}/**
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
 */var Nu=class extends Zl{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function ut(r,e){let t=he(r);return jr.Kr(t.Xi,e)}/**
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
 */var Ou=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var yi=class r{constructor(e,t,n,s,i=ge.min(),a=ge.min(),o=Ve.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var _h=class{constructor(e){this.es=e}};function TR(r,e){let t;if(e.document)t=yS(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=te.fromSegments(e.noDocument.path),s=Di(e.noDocument.readTime);t=Tt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return ae(56709);{let n=te.fromSegments(e.unknownDocument.path),s=Di(e.unknownDocument.version);t=Tt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new Ge(s[0],s[1]);return ge.fromTimestamp(i)})(e.readTime)),t}function yw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:yh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:mu(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Ws(i,a.version.toTimestamp()),createTime:Ws(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:wi(e.version)};else{if(!e.isUnknownDocument())return ae(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:wi(e.version)}}return n}function yh(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function wi(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Di(r){let e=new Ge(r.seconds,r.nanoseconds);return ge.fromTimestamp(e)}function Ms(r,e){let t=(e.baseMutations||[]).map(i=>Mf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>Mf(r.es,i)),s=Ge.fromMillis(e.localWriteTimeMs);return new vu(e.batchId,s,t,n)}function Xo(r,e){let t=Di(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?Di(e.lastLimboFreeSnapshotVersion):ge.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;X((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(bR);return new Dt(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return X(o===1,1966,{count:o}),Xt($a(MD(a.documents[0])))})(e.query):(function(a){return Xt(jD(a))})(e.query),new yi(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Ve.fromBase64String(e.resumeToken))}function RI(r,e){let t=wi(e.snapshotVersion),n=wi(e.lastLimboFreeSnapshotVersion),s;s=er(e.target)?qD(r.es,e.target):vm(e.target)?UD(r.es,e.target):HD(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:tB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function PI(r){let e=jD({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Ml(e,e.limit,"L"):e}function ml(r,e){return new Ou(e.largestBatchId,Mf(r.es,e.overlayMutation))}function ww(r,e){let t=e.path.lastSegment();return[r,Pt(e.path.popLast()),t]}function Dw(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:wi(n.readTime),documentKey:Pt(n.documentKey.path),largestBatchId:n.largestBatchId}}function bR(r){switch(r.name){case"collection":return new Ci(r.args[0].referenceValue,{});case"collection_group":return new Ei(r.args[1].stringValue,{});case"database":return new Na({});case"documents":return new Oa(r.args.map(e=>e.referenceValue),{});case"where":return new ka(Ig(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Jr(typeof e=="number"?e:Number(e),{})}case"sort":return new xa(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new _u(Ig(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Ig(r){return r.fieldReferenceValue?new Kr(Br("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new j(t.functionValue.name,t.functionValue.args?.map(Ig)||[])})(r):mi._fromProto(r)}var wh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){X(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return vr(e).oi({index:Ks,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=ia(e),a=vr(e);return a.add({}).next(o=>{X(typeof o=="number",49019);let c=new vu(o,t,n,s),l=(function(E,g,O){let V=O.baseMutations.map(ee=>jl(E.es,ee)),W=O.mutations.map(ee=>jl(E.es,ee));return{userId:g,batchId:O.batchId,localWriteTimeMs:O.localWriteTime.toMillis(),baseMutations:V,mutations:W}})(this.serializer,this.userId,c),h=[],d=new Fe((p,E)=>Ee(p.canonicalString(),E.canonicalString()));for(let p of s){let E=EI(this.userId,p.key.path,o);d=d.add(p.key.path.popLast()),h.push(a.put(l)),h.push(i.put(E,tR))}return d.forEach(p=>{h.push(this.indexManager.addToCollectionParentIndex(e,p))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),L.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return vr(e).get(t).next(n=>n?(X(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Ms(this.serializer,n)):null)}rs(e,t){return this.ts[t]?L.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return vr(e).oi({index:Ks,range:s},(a,o,c)=>{o.userId===this.userId&&(X(o.batchId>=n,47524,{ss:n}),i=Ms(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=$s;return vr(e).oi({index:Ks,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,$s],[this.userId,Number.POSITIVE_INFINITY]);return vr(e).ni(Ks,t).next(n=>n.map(s=>Ms(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Tl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return ia(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,p=kn(h);if(l===this.userId&&t.path.isEqual(p))return vr(e).get(d).next(E=>{if(!E)throw ae(61480,{_s:a,batchId:d});X(E.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:E.userId,batchId:d}),i.push(Ms(this.serializer,E))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Fe(Ee),s=[];return t.forEach(i=>{let a=Tl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=ia(e).oi({range:o},(l,h,d)=>{let[p,E,g]=l,O=kn(E);p===this.userId&&i.path.isEqual(O)?n=n.add(g):d.done()});s.push(c)}),L.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Tl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Fe(Ee);return ia(e).oi({range:a},(c,l,h)=>{let[d,p,E]=c,g=kn(p);d===this.userId&&n.isPrefixOf(g)?g.length===s&&(o=o.add(E)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(vr(e).get(i).next(a=>{if(a===null)throw ae(35274,{batchId:i});X(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(Ms(this.serializer,a))}))}),L.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return SI(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),L.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return L.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return ia(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=kn(i[1]);s.push(c)}else o.done()}).next(()=>{X(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return NI(e,this.userId,t)}Es(e){return OI(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:$s,lastStreamToken:""})}};function NI(r,e,t){let n=Tl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return ia(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,p]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function vr(r){return ut(r,gn)}function ia(r){return ut(r,La)}function OI(r){return ut(r,Su)}/**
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
 */var Tg=class{getBundleMetadata(e,t){return Iw(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:Di(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Iw(e).put((function(s){return{bundleId:s.id,createTime:wi(Vt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Tw(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:PI(i.bundledQuery),readTime:Di(i.readTime)}})(n)})}saveNamedQuery(e,t){return Tw(e).put((function(s){return{name:s.name,readTime:wi(Vt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Iw(r){return ut(r,nB)}function Tw(r){return ut(r,rB)}/**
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
 */var Dh=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return Qi(e).get(ww(this.userId,t)).next(n=>n?ml(this.serializer,n):null)}getOverlays(e,t){let n=an();return L.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=an();return Qi(e).oi((s,i)=>{let a=ml(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new Ou(t,a);s.push(this.hs(e,o))}),L.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(Pt(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(Qi(e).si(Dg,o))}),L.waitFor(i)}getOverlaysForCollection(e,t,n){let s=an(),i=Pt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Qi(e).ni(Dg,a).next(o=>{for(let c of o){let l=ml(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=an(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Qi(e).oi({index:II,range:o},(c,l,h)=>{let d=ml(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return Qi(e).put((function(s,i,a){let[o,c,l]=ww(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:jl(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function Qi(r){return ut(r,sB)}/**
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
 */var bg=class{Ts(e){return ut(e,Km)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ve.fromUint8Array(n):Ve.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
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
 */var tr=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ue(e.integerValue));else if("doubleValue"in e){let n=Ue(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(mn(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=$u(e);if(n===pe.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===pe.ge)this.Ss(e.mapValue,t);else if(n===pe.me)this.As(t,999);else if(n===pe.fe)this.As(t,7);else if(n===pe.de){let s=e.mapValue?.fields,i=s?.[Ca],a=i?.bytesValue,o=mn(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(Ve.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===pe.Pe)this.vs(e.mapValue,t);else if(n===pe.Ve)this.Ds(e.mapValue,t);else if(n===pe.Ie)this.Cs(e.mapValue,t);else if(n===pe.Re)this.Fs(e.mapValue,t);else if(n===pe.Ae){let s=parseFloat(e.mapValue.fields[ur].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ae(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),pa(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ue(e.fields[ss].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=or(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=ri,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ue(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);te.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[nr].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[si]?.stringValue||"";t.ys(mn(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Ca]?.bytesValue||"";t.ys(mn(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Pn]?.mapValue?.fields||{};s&&(t.Ls(s[ga]?.stringValue||""),t.Ls(s[ma]?.stringValue||"")),this.gs(t)}};tr.$s=new tr;/**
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
 */var Yi=255;function AR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function bw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=AR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var Ag=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=bw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=bw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(Yi),this.Xs(255)}e_(){this.t_(Yi),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===Yi?(this.Xs(Yi),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===Yi?(this.t_(Yi),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},vg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},Sg=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},Gs=class{constructor(){this.r_=new Ag,this.ascending=new vg(this.r_),this.descending=new Sg(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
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
 */var Us=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Al(this.o_),directionalValue:Al(this.a_),orderedDocumentKey:Al(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function Sr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=Aw(r.o_,e.o_),t!==0?t:(t=Aw(r.a_,e.a_),t!==0?t:te.comparator(r.__,e.__)))}function Aw(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Al(r){return MB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function vw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Ih=class{constructor(e){this.E_=new Fe((t,n)=>rt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(X(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=vf(e);if(t!==void 0&&!this.R_(t))return!1;let n=xs(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Fe(rt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new zs(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new zs(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new zs(n.field,n.dir==="asc"?0:1)));return new hi(hi.UNKNOWN_ID,this.collectionId,t,Ia.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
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
 */function kI(r){if(X(r instanceof be||r instanceof ke,20012),r instanceof be){if(r instanceof Fl){let t=r.value.arrayValue?.values?.map(n=>be.create(r.field,"==",n))||[];return ke.create(t,"or")}return r}let e=r.filters.map(t=>kI(t));return ke.create(e,r.op)}function vR(r){if(r.getFilters().length===0)return[];let e=Ng(kI(r));return X(xI(e),7391),Rg(e)||Pg(e)?[e]:e.getFilters()}function Rg(r){return r instanceof be}function Pg(r){return r instanceof ke&&Tm(r)}function xI(r){return Rg(r)||Pg(r)||(function(t){if(t instanceof ke&&_f(t)){for(let n of t.getFilters())if(!Rg(n)&&!Pg(n))return!1;return!0}return!1})(r)}function Ng(r){if(X(r instanceof be||r instanceof ke,34018),r instanceof be)return r;if(r.filters.length===1)return Ng(r.filters[0]);let e=r.filters.map(n=>Ng(n)),t=ke.create(e,r.op);return t=Th(t),xI(t)?t:(X(t instanceof ke,64498),X(wa(t),40251),X(t.filters.length>1,57927),t.filters.reduce((n,s)=>Jm(n,s)))}function Jm(r,e){let t;return X(r instanceof be||r instanceof ke,38388),X(e instanceof be||e instanceof ke,25473),t=r instanceof be?e instanceof be?(function(s,i){return ke.create([s,i],"and")})(r,e):Sw(r,e):e instanceof be?Sw(e,r):(function(s,i){if(X(s.filters.length>0&&i.filters.length>0,48005),wa(s)&&wa(i))return AD(s,i.getFilters());let a=_f(s)?s:i,o=_f(s)?i:s,c=a.filters.map(l=>Jm(l,o));return ke.create(c,"or")})(r,e),Th(t)}function Sw(r,e){if(wa(e))return AD(e,r.getFilters());{let t=e.filters.map(n=>Jm(r,n));return ke.create(t,"or")}}function Th(r){if(X(r instanceof be||r instanceof ke,11850),r instanceof be)return r;let e=r.getFilters();if(e.length===1)return Th(e[0]);if(TD(r))return r;let t=e.map(s=>Th(s)),n=[];return t.forEach(s=>{s instanceof be?n.push(s):s instanceof ke&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:ke.create(n,r.op)}/**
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
 */var Og=class{constructor(){this.f_=new ku}addToCollectionParentIndex(e,t){return this.f_.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(hn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(hn.min())}updateCollectionGroup(e,t,n){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}},ku=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Fe(ve.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Fe(ve.comparator)).toArray()}};/**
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
 */var Rw="IndexedDbIndexManager",Cl=new Uint8Array(0),kg=class{constructor(e,t){this.databaseId=t,this.m_=new ku,this.p_=new En(n=>Ll(n),(n,s)=>Am(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:Pt(s)};return Pw(e).put(i)}return L.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[Ww(t),""],!1,!0);return Pw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(kn(a.parent))}return n})}addFieldIndex(e,t){let n=zo(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=Zi(e);return i.next(o=>{a.put(Dw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=zo(e),s=Zi(e),i=Xi(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=zo(e),n=Xi(e),s=Zi(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return L.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Ih(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=Xi(e),s=!0,i=new Map;return L.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=we(),o=[];return L.forEach(i,(c,l)=>{J(Rw,`Using index ${(function(Y){return`id=${Y.indexId}|cg=${Y.collectionGroup}|f=${Y.fields.map(de=>`${de.fieldPath}:${de.kind}`).join(",")}`})(c)} to execute ${Ll(t)}`);let h=(function(Y,de){let Ce=vf(de);if(Ce===void 0)return null;for(let fe of Vl(Y,Ce.fieldPath))switch(fe.op){case"array-contains-any":return fe.value.arrayValue.values||[];case"array-contains":return[fe.value]}return null})(l,c),d=(function(Y,de){let Ce=new Map;for(let fe of xs(de))for(let A of Vl(Y,fe.fieldPath))switch(A.op){case"==":case"in":Ce.set(fe.fieldPath.canonicalString(),A.value);break;case"not-in":case"!=":return Ce.set(fe.fieldPath.canonicalString(),A.value),Array.from(Ce.values())}return null})(l,c),p=(function(Y,de){let Ce=[],fe=!0;for(let A of xs(de)){let y=A.kind===0?nw(Y,A.fieldPath,Y.startAt):rw(Y,A.fieldPath,Y.startAt);Ce.push(y.value),fe&&(fe=y.inclusive)}return new hr(Ce,fe)})(l,c),E=(function(Y,de){let Ce=[],fe=!0;for(let A of xs(de)){let y=A.kind===0?rw(Y,A.fieldPath,Y.endAt):nw(Y,A.fieldPath,Y.endAt);Ce.push(y.value),fe&&(fe=y.inclusive)}return new hr(Ce,fe)})(l,c),g=this.w_(c,l,p),O=this.w_(c,l,E),V=this.b_(c,l,d),W=this.S_(c.indexId,h,g,p.inclusive,O,E.inclusive,V);return L.forEach(W,ee=>n.ii(ee,t.limit).next(Y=>{Y.forEach(de=>{let Ce=te.fromSegments(de.documentKey);a.has(Ce)||(a=a.add(Ce),o.push(Ce))})}))}).next(()=>o)}return L.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=vR(ke.create(e.filters,"and")).map(n=>Rf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let p=t?this.x_(t[d/l]):Cl,E=this.v_(e,p,n[d%l],s),g=this.D_(e,p,i[d%l],a),O=o.map(V=>this.v_(e,p,V,!0));h.push(...this.createRange(E,g,O))}return h}v_(e,t,n,s){let i=new Us(e,te.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new Us(e,te.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Ih(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return L.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Fe(rt.comparator),h=!1;for(let d of c.filters)for(let p of d.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?h=!0:l=l.add(p.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new Gs;for(let s of xs(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);tr.$s.Ps(i,a)}return n.n_()}x_(e){let t=new Gs;return tr.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new Gs;return tr.$s.Ps(ii(this.databaseId,t),n.i_((function(i){let a=xs(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new Gs);let i=0;for(let a of xs(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&Vr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);tr.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new Gs;c.seed(o.n_()),tr.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof be&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=zo(e),s=Zi(e);return(t?n.ni(wg,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return L.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let p=d?new Ia(d.sequenceNumber,new hn(Di(d.readTime),new te(kn(d.documentKey)),d.largestBatchId)):Ia.empty(),E=h.fields.map(([g,O])=>new zs(rt.fromServerFormat(g),O));return new hi(h.indexId,h.collectionGroup,E,p)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:Ee(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=zo(e),i=Zi(e);return this.B_(e).next(a=>s.ni(wg,IDBKeyRange.bound(t,t)).next(o=>L.forEach(o,c=>i.put(Dw(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return L.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?L.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),L.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?L.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return Xi(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return Xi(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=Xi(e),i=new Fe(Sr);return s.oi({index:DI,range:IDBKeyRange.only([n.indexId,this.uid,Al(this.F_(n,t))])},(a,o)=>{i=i.add(new Us(n.indexId,t,vw(o.arrayValue),vw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Fe(Sr),s=this.C_(t,e);if(s==null)return n;let i=vf(t);if(i!=null){let a=e.data.field(i.fieldPath);if(Vr(a))for(let o of a.arrayValue.values||[])n=n.add(new Us(t.indexId,e.key,this.x_(o),s))}else n=n.add(new Us(t.indexId,e.key,Cl,s));return n}k_(e,t,n,s,i){J(Rw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,p){let E=c.getIterator(),g=l.getIterator(),O=zi(E),V=zi(g);for(;O||V;){let W=!1,ee=!1;if(O&&V){let Y=h(O,V);Y<0?ee=!0:Y>0&&(W=!0)}else O!=null?ee=!0:W=!0;W?(d(V),V=zi(g)):ee?(p(O),O=zi(E)):(O=zi(E),V=zi(g))}})(s,i,Sr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),L.waitFor(a)}B_(e){let t=1;return Zi(e).oi({index:wI,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>Sr(a,o)).filter((a,o,c)=>!o||Sr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=Sr(a,e),c=Sr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Cl,te.empty()),c=s[a+1].l_(this.uid,Cl,te.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return Sr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Nw)}getMinOffset(e,t){return L.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||ae(44426))).next(Nw)}};function Pw(r){return ut(r,Pu)}function Xi(r){return ut(r,iu)}function zo(r){return ut(r,qm)}function Zi(r){return ut(r,su)}function Nw(r){X(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;bm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new hn(e.readTime,e.documentKey,t)}/**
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
 */var xg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new Yr(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>ge.fromTimestamp(new Ge(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ea(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(X(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return ea(e).oi((a,o)=>{let c=Xo(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>L.waitFor(i)).next(()=>s)}forEachTarget(e,t){return ea(e).oi((n,s)=>{let i=Xo(this.serializer,s);t(i)})}z_(e){return Ow(e).get(Ch).next(t=>(X(t!==null,2888),t))}H_(e,t){return Ow(e).put(Ch,t)}J_(e,t){return ea(e).put(RI(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=tB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return ea(e).oi({range:s,index:yI},(a,o,c)=>{let l=Xo(this.serializer,o);Hm(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=Nr(e);return t.forEach(a=>{let o=Pt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),L.waitFor(s)}removeMatchingKeys(e,t,n){let s=Nr(e);return L.forEach(t,i=>{let a=Pt(i.path);return L.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=Nr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=Nr(e),i=we();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=kn(a[1]),h=new te(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=Pt(t.path),s=IDBKeyRange.bound([n],[Ww(n)],!1,!0),i=0;return Nr(e).oi({index:jm,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return ea(e).get(t).next(n=>n?Xo(this.serializer,n):null)}};function ea(r){return ut(r,Va)}function Ow(r){return ut(r,Xs)}function Nr(r){return ut(r,Ma)}/**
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
 */var Fg=class{constructor(e,t){this.db=e,this.garbageCollector=tI(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return El(e,n)}removeReference(e,t,n){return El(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return El(e,t)}eo(e,t){return(function(s,i){let a=!1;return OI(s).ai(o=>NI(s,o,i).next(c=>(c&&(a=!0),L.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,ge.min()),Nr(e).delete((function(d){return[0,Pt(d.path)]})(a))))});s.push(c)}}).next(()=>L.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return El(e,t)}X_(e,t){let n=Nr(e),s,i=Rt.Lr;return n.oi({index:jm},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Rt.Lr&&t(new te(kn(s)),i),i=l,s=c):i=Rt.Lr}).next(()=>{i!==Rt.Lr&&t(new te(kn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function El(r,e){return Nr(r).put((function(n,s){return{targetId:0,path:Pt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function FI(r,e){let t=e;for(let n of r.stages)t=SR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function iB(r,e){return FI(r,[e]).length>0}function LI(r,e){return ze(r)?iB(r,e):Yh(r,e)}function SR(r,e,t){if(e instanceof Ci)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof ka)return(function(s,i,a){return a.filter(o=>{let c=ru(me(i.condition).evaluate(s,o));return c!==void 0&&cn(c,qt)})})(r,e,t);if(e instanceof Ei)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Na)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Oa)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Jr)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof xa)return(function(s,i,a){let o=i.orderings.map(c=>({no:me(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let p=ru(h.evaluate(s,c)),E=ru(h.evaluate(s,l)),g=Nt(p??cr,E??cr);if(g!==0)return d==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Lg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof xa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=ru(me(s.expr).evaluate({serializer:r.serializer},t)),a=ru(me(s.expr).evaluate({serializer:r.serializer},n)),o=Nt(i||cr,a||cr);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function of(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Jr)return{limit:t.limit}}}/**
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
 */var bh=class{constructor(){this.changes=new En(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Tt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?L.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var Vg=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Rr(e).put(n)}removeEntry(e,t,n){return Rr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],yh(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=Tt.newInvalidDocument(t);return Rr(e).oi({index:bl,range:IDBKeyRange.only(Wo(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:Tt.newInvalidDocument(t)};return Rr(e).oi({index:bl,range:IDBKeyRange.only(Wo(t))},(s,i)=>{n={document:this.io(t,i),size:Eh(i)}}).next(()=>n)}getEntries(e,t){let n=at();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=at();return Rr(e).oi((n,s)=>{let i=this.io(te.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=at(),s=new He(te.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,Eh(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return L.resolve();let s=new Fe(Fw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(Wo(s.first()),Wo(s.last())),a=s.getIterator(),o=a.getNext();return Rr(e).oi({index:bl,range:i},(c,l,h)=>{let d=te.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&Fw(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(Wo(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=ze(t)?ve.fromString(zu(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),yh(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Rr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=at();for(let d of l){let p=this.io(te.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);p.isFoundDocument()&&(LI(t,p)||s.has(p.key))&&(h=h.insert(p.key,p))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=at(),a=xw(t,n),o=xw(t,hn.max());return Rr(e).oi({index:_I,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(te.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new Mg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return kw(e).get(yg).next(t=>(X(!!t,20021),t))}ro(e,t){return kw(e).put(yg,t)}io(e,t){if(t){let n=TR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(ge.min())))return n}return Tt.newInvalidDocument(e)}};function VI(r){return new Vg(r)}var Mg=class extends bh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new En(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Fe((i,a)=>Ee(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=yw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=Eh(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=yw(this.uo.serializer,a.convertToNoDocument(ge.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),L.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function kw(r){return ut(r,Ru)}function Rr(r){return ut(r,mh)}function Wo(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function xw(r,e){let t=e.documentKey.path.toArray();return[r,yh(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Fw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=Ee(t[i],n[i]),s)return s;return s=Ee(t.length,n.length),s||(s=Ee(t[t.length-2],n[n.length-2]),s||Ee(t[t.length-1],n[n.length-1]))}/**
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
 */var Gg=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Ah=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&eu(n.mutation,s,Qt.empty(),Ge.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,we()).next(()=>n))}getLocalViewOfDocuments(e,t,n=we()){let s=an();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Ls();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=an();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,we()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=at(),a=nu(),o=(function(){return nu()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof Cn)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),eu(h.mutation,l,h.mutation.getFieldMask(),Ge.now())):a.set(l.key,Qt.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new Gg(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=nu(),s=new He((a,o)=>a-o),i=we();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||Qt.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||we()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=FD();h.forEach(p=>{if(!i.has(p)){let E=DD(t.get(p),n.get(p));E!==null&&d.set(p,E),i=i.add(p)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return L.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return ze(t)?this.getDocumentsMatchingPipeline(e,t,n,s):aS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Sm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):L.resolve(an()),o=Da,c=i;return a.next(l=>L.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?L.resolve():this.remoteDocumentCache.getEntry(e,h).next(p=>{c=c.insert(h,p)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,we())).next(h=>({batchId:o,changes:xD(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new te(t)).next(n=>{let s=Ls();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Ls();return this.indexManager.getCollectionParents(e,i).next(o=>L.forEach(o,c=>{let l=(function(d,p){return new Bi(p,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>Yh(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(ir(t)==="collection_group"){let i=Mm(t),a=Ls();return this.indexManager.getCollectionParents(e,i).next(o=>L.forEach(o,c=>{let l=(function(d,p){let E=d.stages.map(g=>g instanceof Ei?new Ci(p.canonicalString(),{}):g);return new Dt(d.serializer,E)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,ir(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=we();for(let c of Bh(t))o=o.add(te.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new Q("invalid-argument",`Invalid pipeline source to execute offline: ${ar(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>iB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,Tt.newInvalidDocument(o)))});let s=Ls();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&eu(o.mutation,a,Qt.empty(),Ge.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(ir(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,ve.fromString(zu(t)),n);case"collection_group":throw new Q("invalid-argument",`Unexpected collection group pipeline: ${ar(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Bh(t).map(s=>te.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new Q("invalid-argument",`Failed to get overlays for pipeline: ${ar(t)}`)}}};/**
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
 */var Ug=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return L.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Vt(s.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:PI(s.bundledQuery),readTime:Vt(s.readTime)}})(t)),L.resolve()}};/**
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
 */var Hg=class{constructor(){this.overlays=new He(te.comparator),this.ho=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){let n=an();return L.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=an();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),L.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),L.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),L.resolve()}getOverlaysForCollection(e,t,n){let s=an(),i=t.length+1,a=new te(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return L.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new He((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=an(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=an(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return L.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Ou(t,n));let i=this.ho.get(t);i===void 0&&(i=we(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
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
 */var jg=class{constructor(){this.sessionToken=Ve.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}};/**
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
 */var xu=class{constructor(){this.To=new Fe(nt.Po),this.Io=new Fe(nt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new nt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new nt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new te(new ve([])),n=new nt(t,e),s=new nt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new te(new ve([])),n=new nt(t,e),s=new nt(t,e+1),i=we();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new nt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},nt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return te.comparator(e.key,t.key)||Ee(e.wo,t.wo)}static Ro(e,t){return Ee(e.wo,t.wo)||te.comparator(e.key,t.key)}};/**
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
 */var qg=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Fe(nt.Po)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new vu(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new nt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return L.resolve(a)}lookupMutationBatch(e,t){return L.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?$s:this.ss-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new nt(t,0),s=new nt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Fe(Ee);return t.forEach(s=>{let i=new nt(s,0),a=new nt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),L.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;te.isDocumentKey(i)||(i=i.child(""));let a=new nt(new te(i),0),o=new Fe(Ee);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),L.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){X(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return L.forEach(t.mutations,s=>{let i=new nt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new nt(t,0),s=this.bo.firstAfterOrEqual(n);return L.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var Kg=class{constructor(e){this.Co=e,this.docs=(function(){return new He(te.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return L.resolve(n?n.document.mutableCopy():Tt.newInvalidDocument(t))}getEntries(e,t){let n=at();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Tt.newInvalidDocument(s))}),L.resolve(n)}getAllEntries(e){let t=at();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),L.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;ze(t)?(i=ve.fromString(zu(t)),a=h=>iB(t,h)):(i=t.path,a=h=>Yh(t,h));let o=at(),c=new te(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||bm(PD(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return L.resolve(o)}getAllFromCollectionGroup(e,t,n,s){ae(9500)}Fo(e,t){return L.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new $g(this)}getSize(e){return L.resolve(this.size)}},$g=class extends bh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),L.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var Jg=class{constructor(e){this.persistence=e,this.Oo=new En(t=>tB(t),Hm),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.Mo=0,this.No=new xu,this.targetCount=0,this.Bo=Yr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),L.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Yr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.J_(t),L.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),L.waitFor(i).next(()=>s)}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return L.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),L.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),L.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return L.resolve(n)}containsKey(e,t){return L.resolve(this.No.containsKey(t))}};/**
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
 */var Fu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Rt(0),this.Uo=!1,this.Uo=!0,this.ko=new jg,this.referenceDelegate=e(this),this.Qo=new Jg(this),this.indexManager=new Og,this.remoteDocumentCache=(function(s){return new Kg(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new _h(t),this.Ko=new Ug(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Hg,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new qg(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){J("MemoryPersistence","Starting transaction:",e);let s=new zg(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return L.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},zg=class extends Zl{constructor(e){super(),this.currentSequenceNumber=e}},vh=class r{constructor(e){this.persistence=e,this.zo=new xu,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ae(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),L.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),L.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.Yo,n=>{let s=te.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ge.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return L.or([()=>L.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},Sh=class r{constructor(e,t){this.persistence=e,this.Xo=new En(n=>Pt(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=tI(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return L.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?L.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,ge.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),L.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),L.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Ol(e.data.value)),t}eo(e,t,n){return L.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return L.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var Wg=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new eh("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(Wu)})(e),(function(c){c.createObjectStore(Su,{keyPath:eR}),c.createObjectStore(gn,{keyPath:Ew,autoIncrement:!0}).createIndex(Ks,_w,{unique:!0}),c.createObjectStore(La)})(e),Lw(e),(function(c){c.createObjectStore(Fs)})(e));let a=L.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(Ma),c.deleteObjectStore(Va),c.deleteObjectStore(Xs)})(e),Lw(e)),a=a.next(()=>(function(c){let l=c.store(Xs),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ge.min().toTimestamp(),targetCount:0};return l.put(Ch,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(gn).ni().next(d=>{c.deleteObjectStore(gn),c.createObjectStore(gn,{keyPath:Ew,autoIncrement:!0}).createIndex(Ks,_w,{unique:!0});let p=l.store(gn),E=d.map(g=>p.put(g));return L.waitFor(E)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(Ga,{keyPath:cR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(Ru)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(nB,{keyPath:lR})})(e),(function(c){c.createObjectStore(rB,{keyPath:hR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(sB,{keyPath:CR});l.createIndex(Dg,ER,{unique:!1}),l.createIndex(II,_R,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(mh,{keyPath:nR});l.createIndex(bl,rR),l.createIndex(_I,sR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(Fs))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(qm,{keyPath:BR,autoIncrement:!0}).createIndex(wg,dR,{unique:!1}),c.createObjectStore(su,{keyPath:fR}).createIndex(wI,pR,{unique:!1}),c.createObjectStore(iu,{keyPath:gR}).createIndex(DI,mR,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(su).clear()}).next(()=>{t.objectStore(iu).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(Km,{keyPath:yR})})(e)})),n<18&&s>=18&&MB()&&(a=a.next(()=>{t.objectStore(su).clear()}).next(()=>{t.objectStore(iu).clear()})),a}ta(e){let t=0;return e.store(Fs).oi((n,s)=>{t+=Eh(s)}).next(()=>{let n={byteSize:t};return e.store(Ru).put(yg,n)})}ea(e){let t=e.store(Su),n=e.store(gn);return t.ni().next(s=>L.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,$s],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(Ks,a).next(o=>L.forEach(o,c=>{X(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=Ms(this.serializer,c);return SI(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(Ma),n=e.store(Fs);return e.store(Xs).get(Ch).next(s=>{let i=[];return n.oi((a,o)=>{let c=new ve(a),l=(function(d){return[0,Pt(d)]})(c);i.push(t.get(l).next(h=>h?L.resolve():(d=>t.put({targetId:0,path:Pt(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>L.waitFor(i))})}ra(e,t){e.createObjectStore(Pu,{keyPath:uR});let n=t.store(Pu),s=new ku,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Pt(c)})}};return t.store(Fs).oi({_i:!0},(a,o)=>{let c=new ve(a);return i(c.popLast())}).next(()=>t.store(La).oi({_i:!0},([a,o,c],l)=>{let h=kn(o);return i(h.popLast())}))}ia(e){let t=e.store(Va);return t.oi((n,s)=>{let i=Xo(this.serializer,s),a=RI(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(Fs),s=[];return n.oi((i,a)=>{let o=t.store(mh),c=(function(d){return d.document?new te(ve.fromString(d.document.name).popFirst(5)):d.noDocument?te.fromSegments(d.noDocument.path):d.unknownDocument?te.fromSegments(d.unknownDocument.path):ae(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>L.waitFor(s))}_a(e,t){let n=t.store(gn),s=VI(this.serializer),i=new Fu(vh.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??we();Ms(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),L.forEach(o,(c,l)=>{let h=new Et(l),d=Dh.ns(this.serializer,h),p=i.getIndexManager(h),E=wh.ns(h,this.serializer,p,i.referenceDelegate);return new Ah(s,E,d,p).recalculateAndSaveOverlaysForDocumentKeys(new Nu(t,Rt.Lr),c).next()})})}};function Lw(r){r.createObjectStore(Ma,{keyPath:aR}).createIndex(jm,oR,{unique:!0}),r.createObjectStore(Va,{keyPath:"targetId"}).createIndex(yI,iR,{unique:!0}),r.createObjectStore(Xs)}var Pr="IndexedDbPersistence",uf=18e5,cf=5e3,lf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",MI="main",Qg=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=p=>Promise.resolve(),!r.En())throw new Q(H.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Fg(this,s),this.Pa=t+MI,this.serializer=new _h(c),this.Ia=new jr(this.Pa,this.ua,new Wg(this.serializer)),this.ko=new bg,this.Qo=new xg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=VI(this.serializer),this.Ko=new Tg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Xe(Pr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Q(H.FAILED_PRECONDITION,lf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Rt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>_l(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(as(e))return J(Pr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return J(Pr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return Qo(e).get(Wi).next(t=>L.resolve(this.ba(t)))}Sa(e){return _l(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,uf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=ut(t,Ga);return n.ni().next(s=>{let i=this.Da(s,uf),a=s.filter(o=>i.indexOf(o)===-1);return L.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?L.resolve(!0):Qo(e).get(Wi).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,cf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new Q(H.FAILED_PRECONDITION,lf);return!1}}return!(!this.networkEnabled||!this.inForeground)||_l(e).ni().next(n=>this.Da(n,cf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&J(Pr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[Wu,Ga],e=>{let t=new Nu(e,Rt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>_l(e).ni().next(t=>this.Da(t,uf).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return wh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new kg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Dh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){J(Pr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?IR:c===17?vI:c===16?DR:c===15?$m:c===14?AI:c===13?bI:c===12?wR:c===11?TI:void ae(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new Nu(o,this.$o?this.$o.next():Rt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Xe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new Q(H.FAILED_PRECONDITION,XD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return Qo(e).get(Wi).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,cf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new Q(H.FAILED_PRECONDITION,lf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Qo(e).put(Wi,t)}static En(){return jr.En()}ya(e){let t=Qo(e);return t.get(Wi).next(n=>this.ba(n)?(J(Pr,"Releasing primary lease."),t.delete(Wi)):L.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Xe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;VB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return J(Pr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Xe(Pr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Xe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Qo(r){return ut(r,Wu)}function _l(r){return ut(r,Ga)}function zm(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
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
 */var Yg=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=we(),s=we();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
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
 */function RR(r,e){return te.comparator(r.key,e.key)}/**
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
 */var Xg=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var Rh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return VB()?8:ZD(Qe())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new Xg;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return ze(t)?L.resolve():n.documentReadCount<this.Wa?(ta()<=Te.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",tu(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),L.resolve()):(ta()<=Te.DEBUG&&J("QueryEngine","Query:",tu(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(ta()<=Te.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",tu(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Xt(t))):L.resolve())}za(e,t){if(ze(t))return L.resolve(null);let n=t;if(sw(n))return L.resolve(null);let s=Xt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Ml(n,null,"F"),s=Xt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=we(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,Ml(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(ze(t)?(function(a){for(let o of a.stages){if(o instanceof Jr||o instanceof hh)return!1;if(o instanceof ka){if(o.condition instanceof ah&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Kr&&o.condition._expr.params[0].fieldName===da)continue;return!1}}return!0})(t):sw(t))||s.isEqual(ge.min())?L.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?L.resolve(null):(ta()<=Te.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),mw(t)),this.eu(e,a,t,RD(s,Da)).next(o=>o))})}Za(e,t){let n,s;return ze(e)?(n=new Fe(RR),s=i=>iB(e,i)):(n=new Fe(Rm(e)),s=i=>Yh(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(ze(e))return(function(o){return o.stages.some(c=>c instanceof Jr||c instanceof hh)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return ta()<=Te.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",mw(t)),this.ja.getDocumentsMatchingQuery(e,t,hn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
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
 */var Wm="LocalStore",PR=3e8,Zg=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new He(Ee),this.ru=new En(i=>tB(i),Hm),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ah(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function GI(r,e,t,n){return new Zg(r,e,t,n)}async function UI(r,e){let t=he(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=we();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function NR(r,e){let t=he(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,p=d.keys(),E=L.resolve();return p.forEach(g=>{E=E.next(()=>h.getEntry(c,g)).next(O=>{let V=l.docVersions.get(g);X(V!==null,48541),O.version.compareTo(V)<0&&(d.applyToRemoteDocument(O,l),O.isValidDocument()&&(O.setReadTime(l.commitVersion),h.addEntry(O)))})}),E.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=we();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function HI(r){let e=he(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function OR(r,e){let t=he(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let p=s.get(d);if(!p)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let E=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?E=E.withResumeToken(Ve.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):h.resumeToken.approximateByteSize()>0&&(E=E.withResumeToken(h.resumeToken,n)),s=s.insert(d,E),(function(O,V,W){return O.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=PR?!0:W.addedDocuments.size+W.modifiedDocuments.size+W.removedDocuments.size>0})(p,E,h)&&o.push(t.Qo.updateTargetData(i,E))});let c=at(),l=we();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(kR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(ge.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return L.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function kR(r,e,t){let n=we(),s=we();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=at();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(ge.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):J(Wm,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function xR(r,e){let t=he(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=$s),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function Ph(r,e){let t=he(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,L.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new yi(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Ua(r,e,t){let n=he(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!as(a))throw a;J(Wm,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function em(r,e,t){let n=he(r),s=ge.min(),i=we();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=he(c),p=d.ru.get(h);return p!==void 0?L.resolve(d.nu.get(p)):d.Qo.getTargetData(l,h)})(n,a,ze(e)?e:Xt(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:ge.min(),t?i:we())).next(o=>(qI(n,o),{documents:o,cu:i})))}function jI(r,e){let t=he(r),n=he(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function tm(r,e){let t=he(r),n=t.iu.get(e)||ge.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,RD(n,Da),Number.MAX_SAFE_INTEGER)).then(s=>(qI(t,s),s))}function qI(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||ge.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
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
 */var nm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Xe(t),this.Au=!1):J("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var Mn="RemoteStore",rm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Yr(1e3),this.xu=new Yr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{bi(this)&&(J(Mn,"Restarting streams for network reachability change."),await(async function(c){let l=he(c);l.vu.add(4),await Qu(l),l.Fu.set("Unknown"),l.vu.delete(4),await aB(l)})(this))})}),this.Fu=new nm(n,s)}};async function aB(r){if(bi(r))for(let e of r.Du)await e(!0)}async function Qu(r){for(let e of r.Du)await e(!1)}function sm(r,e){return r.wu.get(e)||void 0}function oB(r,e){let t=he(r),n=sm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=sm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(p,E){return E%2!=0?p.xu.next():p.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);J(Mn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new yi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),Xm(t)?Ym(t):za(t).cr()&&Qm(t,i)}function Ha(r,e){let t=he(r),n=za(t),s=sm(t,e);J(Mn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&KI(t,s),t.yu.size===0&&(n.cr()?n.hr():bi(t)&&t.Fu.set("Unknown"))}function Qm(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ge.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void J(Mn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}za(r).wr(e)}function KI(r,e){r.Ou.st(e),za(r).br(e)}function Ym(r){r.Ou=new Of({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):we()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),za(r).start(),r.Fu.Vu()}function Xm(r){return bi(r)&&!za(r).ur()&&r.yu.size>0}function bi(r){return he(r).vu.size===0}function $I(r){r.Ou=void 0}async function FR(r){r.Fu.set("Online")}async function LR(r){r.yu.forEach((e,t)=>{Qm(r,e)})}async function VR(r,e){$I(r),Xm(r)?(r.Fu.mu(e),Ym(r)):r.Fu.set("Unknown")}async function MR(r,e,t){if(r.Fu.set("Online"),e instanceof Ul&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){J(Mn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Nh(r,n)}else if(e instanceof la?r.Ou.It(e):e instanceof Gl?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(ge.min()))try{let n=await HI(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ve.EMPTY_BYTE_STRING,d.snapshotVersion)),KI(i,l);let p=new yi(d.target,l,h,d.sequenceNumber);Qm(i,p)});let c=(function(h,d){let p=new Map;d.targetChanges.forEach((g,O)=>{let V=h.bu.get(O);V!==void 0&&p.set(V,g)});let E=new He(Ee);return d.targetMismatches.forEach((g,O)=>{let V=h.bu.get(g);V!==void 0&&(E=E.insert(V,O))}),new Ta(d.snapshotVersion,p,E,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){J(Mn,"Failed to raise snapshot:",n),await Nh(r,n)}}async function Nh(r,e,t){if(!as(e))throw e;r.vu.add(1),await Qu(r),r.Fu.set("Offline"),t||(t=()=>HI(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{J(Mn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await aB(r)})}function JI(r,e){return e().catch(t=>Nh(r,t,e))}async function Ja(r){let e=he(r),t=Xr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:$s;for(;GR(e);)try{let s=await xR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,UR(e,s)}catch(s){await Nh(e,s)}zI(e)&&WI(e)}function GR(r){return bi(r)&&r.gu.length<10}function UR(r,e){r.gu.push(e);let t=Xr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function zI(r){return bi(r)&&!Xr(r).ur()&&r.gu.length>0}function WI(r){Xr(r).start()}async function HR(r){Xr(r).Fr()}async function jR(r){let e=Xr(r);for(let t of r.gu)e.vr(t.mutations)}async function qR(r,e,t){let n=r.gu.shift(),s=_g.from(n,e,t);await JI(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ja(r)}async function KR(r,e){e&&Xr(r).Sr&&await(async function(n,s){if((function(a){return lS(a)&&a!==H.ABORTED})(s.code)){let i=n.gu.shift();Xr(n).Er(),await JI(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ja(n)}})(r,e),zI(r)&&WI(r)}async function Vw(r,e){let t=he(r);t.asyncQueue.verifyOperationInProgress(),J(Mn,"RemoteStore received new credentials");let n=bi(t);t.vu.add(3),await Qu(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await aB(t)}async function im(r,e){let t=he(r);e?(t.vu.delete(2),await aB(t)):e||(t.vu.add(2),await Qu(t),t.Fu.set("Unknown"))}function za(r){return r.Mu||(r.Mu=(function(t,n,s){let i=he(t);return i.Mr(),new Jf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:FR.bind(null,r),wn:LR.bind(null,r),Sn:VR.bind(null,r),yr:MR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),Xm(r)?Ym(r):r.Fu.set("Unknown")):(await r.Mu.stop(),$I(r))})),r.Mu}function Xr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=he(t);return i.Mr(),new zf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:HR.bind(null,r),Sn:KR.bind(null,r),Dr:jR.bind(null,r),Cr:qR.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await Ja(r)):(await r.Nu.stop(),r.gu.length>0&&(J(Mn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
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
 */var Oh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Xe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var am=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new on,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(H.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Zm(r,e){if(Xe("AsyncQueue",`${e}: ${r}`),as(r))return new Q(H.UNAVAILABLE,`${e}: ${r}`);throw r}/**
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
 */var au="IndexBackfiller",om=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){J(au,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();J(au,`Documents written: ${t}`)}catch(t){as(t)?J(au,"Ignoring IndexedDB error during index backfill: ",t):await is(t)}await this.Ju(6e4)})}},um=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return L.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return J(au,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(J(au,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=PD(i);bm(a,n)>0&&(n=a)}),new hn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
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
 */var QI="firestore_clients";function Mw(r,e){return`${QI}_${r}_${e}`}var YI="firestore_mutations";function Gw(r,e,t){let n=`${YI}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var XI="firestore_targets";function hf(r,e){return`${XI}_${r}_${e}`}/**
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
 */var Rn="SharedClientState",kh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new Q(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Xe(Rn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},ou=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new Q(n.error.code,n.error.message))),i?new r(e,n.state,s):(Xe(Rn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},xh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=Pm();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=iD(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Xe(Rn,`Failed to parse client data for instance '${e}': ${t}`),null)}},cm=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Xe(Rn,`Failed to parse online state: ${e}`),null)}},Lu=class{constructor(){this.activeTargetIds=Pm()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},uu=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new He(Ee),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=Mw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new Lu),this.hc=new RegExp(`^${QI}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${YI}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${XI}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(Mw(this.persistenceKey,n));if(s){let i=xh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(hf(this.persistenceKey,e));if(s){let i=ou.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(hf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return J(Rn,"READ",e,t),t}setItem(e,t){J(Rn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){J(Rn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(J(Rn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Xe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=Rt.Lr;if(i!=null)try{let o=JSON.parse(i);X(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Xe(Rn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==Rt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new kh(this.currentUser,e,t,n),i=Gw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=Gw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=hf(this.persistenceKey,e),i=new ou(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return xh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return kh.tc(new Et(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return ou.tc(s,t)}Vc(e){return cm.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);J(Rn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=Pm();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Fh=class{constructor(){this.Qc=new Lu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Lu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */function ZI(){return typeof window<"u"?window:null}function vl(){return typeof document<"u"?document:null}/**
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
 */var Vu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||te.comparator(t.key,n.key):(t,n)=>te.comparator(t.key,n.key),this.keyedMap=Ls(),this.sortedSet=new He(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Lh=class{constructor(){this.Kc=new He(te.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ae(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},ja=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Vu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&eB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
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
 */var lm=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},hm=class{constructor(){this.queries=Uw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=he(t),i=s.queries;s.queries=Uw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new Q(H.ABORTED,"Firestore shutting down"))}};function Uw(){return new En(r=>CI(r),eB)}async function eT(r,e){let t=he(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new lm,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=Zm(a,`Initialization of query '${ze(e.query)?ar(e.query):tu(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&eC(t)}async function tT(r,e){let t=he(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function $R(r,e){let t=he(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&eC(t)}function JR(r,e,t){let n=he(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function eC(r){r.Yc.forEach(e=>{e.next()})}var Bm;(function(r){r.Default="default",r.Cache="cache"})(Bm||(Bm={}));var Vh=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new ja(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=ja.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Bm.Cache}};/**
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
 */var Mh=class{constructor(e){this.key=e}},Gh=class{constructor(e){this.key=e}},dm=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=we(),this.mutatedKeys=we(),this.Rl=ze(e)?Lg(e):Rm(e),this.Al=new Vu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new Lh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,p)=>{let E=s.get(d),g=LI(this.query,p)?p:null,O=!!E&&this.mutatedKeys.has(E.key),V=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),W=!1;E&&g?E.data.isEqual(g.data)?O!==V&&(n.track({type:3,doc:g}),W=!0):this.pl(E,g)||(n.track({type:2,doc:g}),W=!0,(c&&this.Rl(g,c)>0||l&&this.Rl(g,l)<0)&&(o=!0)):!E&&g?(n.track({type:0,doc:g}),W=!0):E&&!g&&(n.track({type:1,doc:E}),W=!0,(c||l)&&(o=!0)),W&&(g?(a=a.add(g),i=V?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(ze(this.query)){let d=[];a.forEach(g=>d.push(g));let p=FI(this.query,d),E=new Vu(Lg(this.query));for(let g of p)E=E.add(g);a.forEach(g=>{E.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=E}else{let d=this.yl(this.query);for(;a.size>h;){let p=d==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return ze(e)?of(e)?.limit:e.limit||void 0}yl(e){if(ze(e)){let t=of(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(ze(e)){let n=of(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(E,g){let O=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ae(20277,{Bt:V})}};return O(E)-O(g)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new ja(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Lh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=we(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Gh(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Mh(n))}),t}vl(e){this.Tl=e.cu,this.Il=we();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return ja.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Wa="SyncEngine",fm=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},pm=class{constructor(e){this.key=e,this.Cl=!1}},gm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new En(o=>CI(o),eB),this.Ml=new Map,this.Nl=new Set,this.Bl=new He(te.comparator),this.Ll=new Map,this.$l=new xu,this.Ul={},this.kl=new Map,this.Ql=Yr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function zR(r,e,t=!0){let n=uB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await nT(n,e,t,!0),s}async function WR(r,e){let t=uB(r);await nT(t,e,!0,!1)}async function nT(r,e,t,n){let s=await Ph(r.localStore,ze(e)?e:Xt(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await tC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&oB(r.remoteStore,s),o}async function tC(r,e,t,n,s){r.Kl=(d,p,E)=>(async function(O,V,W,ee){let Y=V.view.dl(W);Y.Xa&&(Y=await em(O.localStore,V.query,!1).then(({documents:A})=>V.view.dl(A,Y)));let de=ee&&ee.targetChanges.get(V.targetId),Ce=ee&&ee.targetMismatches.get(V.targetId)!=null,fe=V.view.applyChanges(Y,O.isPrimaryClient,de,Ce);return mm(O,V.targetId,fe.Sl),fe.snapshot})(r,d,p,E);let i=await em(r.localStore,e,!0),a=new dm(e,i.cu),o=a.dl(i.documents),c=gu.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);mm(r,t,l.Sl);let h=new fm(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function QR(r,e,t){let n=he(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!eB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Ua(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Ha(n.remoteStore,s.targetId),qa(n,s.targetId)}).catch(is)):(qa(n,s.targetId),await Ua(n.localStore,s.targetId,!0))}async function YR(r,e){let t=he(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Ha(t.remoteStore,n.targetId))}async function XR(r,e,t){let n=iC(r);try{let s=await(function(a,o){let c=he(a),l=Ge.now(),h=o.reduce((E,g)=>E.add(g.key),we()),d,p;return c.persistence.runTransaction("Locally write mutations","readwrite",E=>{let g=at(),O=we();return c.su.getEntries(E,h).next(V=>{g=V,g.forEach((W,ee)=>{ee.isValidDocument()||(O=O.add(W))})}).next(()=>c.localDocuments.getOverlayedDocuments(E,g)).next(V=>{d=V;let W=[];for(let ee of o){let Y=sS(ee,d.get(ee.key).overlayedDocument);Y!=null&&W.push(new Cn(ee.key,Y,CD(Y.value.mapValue),jt.exists(!0)))}return c.mutationQueue.addMutationBatch(E,l,W,o)}).next(V=>{p=V;let W=V.applyToLocalDocumentSet(d,O);return c.documentOverlayCache.saveOverlays(E,V.batchId,W)})}).then(()=>({batchId:p.batchId,changes:xD(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new He(Ee)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await os(n,s.changes),await Ja(n.remoteStore)}catch(s){let i=Zm(s,"Failed to persist write");t.reject(i)}}async function rT(r,e){let t=he(r);try{let n=await OR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(X(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?X(a.Cl,14607):s.removedDocuments.size>0&&(X(a.Cl,42227),a.Cl=!1))}),await os(t,n,e)}catch(n){await is(n)}}function Hw(r,e,t){let n=he(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=he(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let p of d.zc)p.Zc(o)&&(l=!0)}),l&&eC(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function ZR(r,e,t){let n=he(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new He(te.comparator);a=a.insert(i,Tt.newNoDocument(i,ge.min()));let o=we().add(i),c=new Ta(ge.min(),new Map,new He(Ee),a,at(),o);await rT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),sC(n)}else await Ua(n.localStore,e,!1).then(()=>qa(n,e,t)).catch(is)}async function eP(r,e){let t=he(r),n=e.batch.batchId;try{let s=await NR(t.localStore,e);rC(t,n,null),nC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await os(t,s)}catch(s){await is(s)}}async function tP(r,e,t){let n=he(r);try{let s=await(function(a,o){let c=he(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(X(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);rC(n,e,t),nC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await os(n,s)}catch(s){await is(s)}}function nC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function rC(r,e,t){let n=he(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function qa(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||sT(r,n)})}function sT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Ha(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),sC(r))}function mm(r,e,t){for(let n of t)n instanceof Mh?(r.$l.addReference(n.key,e),nP(r,n)):n instanceof Gh?(J(Wa,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||sT(r,n.key)):ae(19791,{Gl:n})}function nP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(J(Wa,"New document in limbo: "+t),r.Nl.add(n),sC(r))}function sC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new te(ve.fromString(e)),n=r.Ql.next();r.Ll.set(n,new pm(t)),r.Bl=r.Bl.insert(t,n),oB(r.remoteStore,new yi(Xt($a(t.path)),n,"TargetPurposeLimboResolution",Rt.Lr))}}async function os(r,e,t){let n=he(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=Yg.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=he(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>L.forEach(l,p=>L.forEach(p.Ua,E=>h.persistence.referenceDelegate.addReference(d,p.targetId,E)).next(()=>L.forEach(p.ka,E=>h.persistence.referenceDelegate.removeReference(d,p.targetId,E)))))}catch(d){if(!as(d))throw d;J(Wm,"Failed to update sequence numbers: "+d)}for(let d of l){let p=d.targetId;if(!d.fromCache){let E=h.nu.get(p),g=E.snapshotVersion,O=E.withLastLimboFreeSnapshotVersion(g);h.nu=h.nu.insert(p,O)}}})(n.localStore,i))}async function rP(r,e){let t=he(r);if(!t.currentUser.isEqual(e)){J(Wa,"User change. New user:",e.toKey());let n=await UI(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new Q(H.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await os(t,n.ou)}}function sP(r,e){let t=he(r),n=t.Ll.get(e);if(n&&n.Cl)return we().add(n.key);{let s=we(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function iP(r,e){let t=he(r),n=await em(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&mm(t,e.targetId,s.Sl),s}async function aP(r,e){let t=he(r);return tm(t.localStore,e).then(n=>os(t,n))}async function oP(r,e,t,n){let s=he(r),i=await(function(o,c){let l=he(o),h=he(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(p=>p?l.localDocuments.getDocuments(d,p):L.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await Ja(s.remoteStore):t==="acknowledged"||t==="rejected"?(rC(s,e,n||null),nC(s,e),(function(o,c){he(he(o).mutationQueue).cs(c)})(s.localStore,e)):ae(6720,"Unknown batchState",{jl:t}),await os(s,i)):J(Wa,"Cannot apply mutation batch with id: "+e)}async function uP(r,e){let t=he(r);if(uB(t),iC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await jw(t,n.toArray());t.ql=!0,await im(t.remoteStore,!0);for(let i of s)oB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(qa(t,a),Ua(t.localStore,a,!0))),Ha(t.remoteStore,a)}),await s,await jw(t,n),(function(a){let o=he(a);o.Ll.forEach((c,l)=>{Ha(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new He(te.comparator)})(t),t.ql=!1,await im(t.remoteStore,!1)}}async function jw(r,e,t){let n=he(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await Ph(n.localStore,ze(c[0])?c[0]:Xt(c[0]));for(let l of c){let h=n.Ol.get(l),d=await iP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await jI(n.localStore,a);o=await Ph(n.localStore,l),await tC(n,iT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function iT(r){return er(r)?r:ND(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function cP(r){return(function(t){return he(he(t).persistence).La()})(he(r).localStore)}async function lP(r,e,t,n){let s=he(r);if(s.ql)return void J(Wa,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(ze(i[0]))switch(ir(i[0])){case"collection_group":case"collection":a=await tm(s.localStore,dI(i[0]));break;case"documents":a=await(function(l,h){let d=he(l),p=we(...Bh(h).map(E=>te.fromPath(E)));return d.persistence.runTransaction("Get documents for pipeline","readonly",E=>d.su.getEntries(E,p)).then(E=>E)})(s.localStore,i[0]);break;default:un(""),a=Ls()}else a=await tm(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Ta.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ve.EMPTY_BYTE_STRING);await os(s,a,o);break}case"rejected":await Ua(s.localStore,e,!0),qa(s,e,n);break;default:ae(64155,t)}}async function hP(r,e,t){let n=uB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){J(Wa,"Adding an already active target "+s);continue}let i=await jI(n.localStore,s),a=await Ph(n.localStore,i);await tC(n,iT(i),a.targetId,!1,a.resumeToken),oB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Ua(n.localStore,s,!1).then(()=>{Ha(n.remoteStore,s),qa(n,s)}).catch(is)}}function uB(r){let e=he(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=rT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=sP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=ZR.bind(null,e),e.Fl.yr=$R.bind(null,e.eventManager),e.Fl.Wl=JR.bind(null,e.eventManager),e}function iC(r){let e=he(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=eP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=tP.bind(null,e),e}var Zr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Xh(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return GI(this.persistence,new Rh,e.initialUser,this.serializer)}Hl(e){return new Fu(vh.Jo,this.serializer)}zl(e){return new Fh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Zr.provider={build:()=>new Zr};var Uh=class extends Zr{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){X(this.persistence.referenceDelegate instanceof Sh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new th(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Ht.withCacheSize(this.cacheSizeBytes):Ht.DEFAULT;return new Fu(n=>Sh.Jo(n,t),this.serializer)}},Mu=class extends Zr{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await iC(this.Xl.syncEngine),await Ja(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return GI(this.persistence,new Rh,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new th(n,e.asyncQueue,t)}Zl(e,t){let n=new um(t,this.persistence);return new om(e.asyncQueue,n)}Hl(e){let t=zm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Ht.withCacheSize(this.cacheSizeBytes):Ht.DEFAULT;return new Qg(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,ZI(),vl(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Fh}},Hh=class extends Mu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof uu&&(this.sharedClientState.syncEngine={$c:oP.bind(null,t),Uc:lP.bind(null,t),kc:hP.bind(null,t),La:cP.bind(null,t),Lc:aP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await uP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=ZI();if(!uu.En(t))throw new Q(H.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=zm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new uu(t,e.asyncQueue,n,e.clientId,e.initialUser)}},es=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Hw(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=rP.bind(null,this.syncEngine),await im(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new hm})()}createDatastore(e){let t=Xh(e.databaseInfo.databaseId),n=RS(e.databaseInfo);return PS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new rm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Hw(this.syncEngine,t,0),(function(){return Wl.En()?new Wl:new jf})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new gm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=he(t);J(Mn,"RemoteStore shutting down."),n.vu.add(5),await Qu(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};es.provider={build:()=>new es};/**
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
 */var ts="FirestoreClient",Cm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Et.UNAUTHENTICATED,this.clientId=ha.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{J(ts,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(J(ts,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new on;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Zm(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Bf(r,e){r.asyncQueue.verifyOperationInProgress(),J(ts,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await UI(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function qw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await BP(r);J(ts,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Vw(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>Vw(e.remoteStore,s)),r._onlineComponents=e}async function BP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){J(ts,"Using user provided OfflineComponentProvider");try{await Bf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===H.FAILED_PRECONDITION||s.code===H.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;un("Error using user provided cache. Falling back to memory cache: "+t),await Bf(r,new Zr)}}else J(ts,"Using default OfflineComponentProvider"),await Bf(r,new Uh(void 0));return r._offlineComponents}async function aT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(J(ts,"Using user provided OnlineComponentProvider"),await qw(r,r._uninitializedComponentsProvider._online)):(J(ts,"Using default OnlineComponentProvider"),await qw(r,new es))),r._onlineComponents}function dP(r){return aT(r).then(e=>e.syncEngine)}async function Em(r){let e=await aT(r),t=e.eventManager;return t.onListen=zR.bind(null,e.syncEngine),t.onUnlisten=QR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=WR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=YR.bind(null,e.syncEngine),t}function oT(r,e,t,n){let s=new Oh(n),i=new Vh(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>eT(await Em(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>tT(await Em(r),i))}}function uT(r,e,t={}){let n=new on;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Oh({next:p=>{h.Lu(),a.enqueueAndForget(()=>tT(i,d));let E=p.docs.has(o);!E&&p.fromCache?l.reject(new Q(H.UNAVAILABLE,"Failed to get document because the client is offline.")):E&&p.fromCache&&c&&c.source==="server"?l.reject(new Q(H.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new Vh($a(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return eT(i,d)})(await Em(r),r.asyncQueue,e,t,n)),n.promise}function cT(r,e){let t=new on;return r.asyncQueue.enqueueAndForget(async()=>XR(await dP(r),e,t)),t.promise}/**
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
 */var aC=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ot(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new fP(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Br("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},fP=class extends aC{data(){return super.data()}};/**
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
 */var jh=class{convertValue(e,t="none"){switch(st(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Lr(e))return this.convertToInt32Value(e.mapValue);if(ln(e))return this.convertToDecimal128Value(e.mapValue)}return Ue(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(mn(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return fi.instance();case 1:return pi.instance();default:throw ae(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return rs(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[ri].arrayValue?.values?.map(n=>Ue(n.doubleValue));return new Zt(t)}convertToBsonObjectId(e){let t=e.fields?.[si]?.stringValue??"";return new ba(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ca],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=mn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Fn(Ve.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[nr],n=Number(t?.mapValue?.fields?.[lu]?.integerValue),s=Number(t?.mapValue?.fields?.[hu]?.integerValue);return new Aa(n,s)}convertToRegexValue(e){let t=e.fields?.[Pn]?.mapValue?.fields?.[ga]?.stringValue??"",n=e.fields?.[Pn]?.mapValue?.fields?.[ma]?.stringValue??"";return new Pa(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[ss]?.integerValue);return new Ra(t)}convertToDecimal128Value(e){let t=e.fields?.[ur]?.stringValue??"";return new va(t)}convertGeoPoint(e){return new rr(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=qu(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(fa(e));default:return null}}convertTimestamp(e){let t=or(e);return new Ge(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=ve.fromString(e);X(JD(n),9688,{name:e});let s=new Fr(n.get(1),n.get(3)),i=new te(n.popFirst(5));return s.isEqual(t)||Xe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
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
 */function lT(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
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
 */var Kw="AsyncQueue",qh=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Yl(this,"async_queue_retry"),this.TE=()=>{let n=vl();n&&J(Kw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=vl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=vl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new on;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!as(e))throw e;J(Kw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Xe("INTERNAL UNHANDLED ERROR: ",$w(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=am.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ae(47125,{dE:$w(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function $w(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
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
 */var ns=class extends xm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new qh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new qh(e),this._firestoreClient=void 0,await e}}};function oC(r,e,t){t||(t=Nl);let n=Mi(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(dn(i,e))return s;throw new Q(H.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(H.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<eI)throw new Q(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&ms(e.host)&&Ec(e.host),n.initialize({options:e,instanceIdentifier:t})}function Yu(r){if(r._terminated)throw new Q(H.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||pP(r),r._firestoreClient}function pP(r){let e=r._freezeSettings(),t=OS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Cm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function uC(r){if(r._initialized&&!r._terminated)throw new Q(H.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new on;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!jr.En())return Promise.resolve();let s=n+MI;await jr.delete(s)})(zm(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function cC(r){return ME(r.app,"firestore",r._databaseId.database),r._delete()}/**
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
 */var Gu=class extends jh{constructor(e){super(),this.firestore=e}convertBytes(e){return new Fn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ot(this.firestore,null,t)}};/**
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
 */var Or=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},xr=class r extends aC{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Zs(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Br("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(H.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};xr._jsonSchemaVersion="firestore/documentSnapshot/1.0",xr._jsonSchema={type:Ze("string",xr._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};var Zs=class extends xr{data(e={}){return super.data(e)}},ei=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Or(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Zs(this._firestore,this._userDataWriter,n.key,n,new Or(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(H.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{ze(s._snapshot.query)?Lg(s._snapshot.query):Rm(s.query._query);let c=new Zs(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new Zs(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Or(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:gP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(H.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ha.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function gP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ae(61501,{type:r})}}/**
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
 */ei._jsonSchemaVersion="firestore/querySnapshot/1.0",ei._jsonSchema={type:Ze("string",ei._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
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
 */function mP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new Q(H.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Xu=class{},hC=class extends Xu{};function gT(r,e,...t){let n=[];e instanceof Xu&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof BC).length,o=i.filter(c=>c instanceof cB).length;if(a>1||a>0&&o>0)throw new Q(H.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var cB=class r extends hC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return CT(e._query,t),new gi(e.firestore,e.converter,Qh(e._query,t))}_parse(e){let t=Fm(e.firestore);return(function(i,a,o,c,l,h,d){let p;if((function(O,V){if(typeof O=="number"&&isNaN(O)&&V!=="=="&&V!=="!="&&V!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(O===null&&V!=="=="&&V!=="!="&&V!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new Q(H.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){BT(d,h);let g=[];for(let O of d)g.push(hT(c,i,O));p={arrayValue:{values:g}}}else p=hT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||BT(d,h),p=aI(o,a,d,h==="in"||h==="not-in");return be.create(l,h,p)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function mT(r,e,t){let n=e,s=Br("where",r);return cB._create(s,n,t)}var BC=class r extends Xu{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:ke.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)CT(a,c),a=Qh(a,c)})(e._query,t),new gi(e.firestore,e.converter,Qh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function hT(r,e,t){if(typeof(t=$e(t))=="string"){if(t==="")throw new Q(H.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Sm(e)&&t.indexOf("/")!==-1)throw new Q(H.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(ve.fromString(t));if(!te.isDocumentKey(n))throw new Q(H.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return ii(r,new te(n))}if(t instanceof ot)return ii(r,t._key);throw new Q(H.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Hu(t)}.`)}function BT(r,e){if(!Array.isArray(r)||r.length===0)throw new Q(H.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function CT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(H.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(H.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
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
 */function dT(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var dC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=CP(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function ET(r){return new dC(r)}var fC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=es.provider,this._offlineComponentProvider={build:t=>new Mu(t,e?.cacheSizeBytes,this.forceOwnership)}}},pC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=es.provider,this._offlineComponentProvider={build:t=>new Hh(t,e?.cacheSizeBytes)}}};function CP(r){return new fC(r?.forceOwnership)}function _T(){return new pC}/**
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
 */var gC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Fm(e)}set(e,t,n){this._verifyNotCommitted();let s=lC(e,this._firestore),i=lT(s.converter,t,n),a=rI(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,jt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=lC(e,this._firestore),a;return a=typeof(t=$e(t))=="string"||t instanceof di?iI(this._dataReader,"WriteBatch.update",i._key,t,n,s):sI(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,jt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=lC(e,this._firestore);return this._mutations=this._mutations.concat(new ci(t._key,jt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Q(H.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function lC(r,e){if((r=$e(r)).firestore!==e)throw new Q(H.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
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
 */function yT(r){r=Ii(r,ot);let e=Ii(r.firestore,ns),t=Yu(e);return uT(t,r._key).then(n=>wT(e,r,n))}function lB(r,...e){r=$e(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||dT(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(dT(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof ot)a=Ii(r.firestore,ns),o=$a(r._key.path),i={next:l=>{e[n]&&e[n](wT(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Ii(r,gi);a=Ii(l.firestore,ns),o=l._query;let h=new Gu(a);i={next:d=>{e[n]&&e[n](new ei(a,h,l,d))},error:e[n+1],complete:e[n+2]},mP(r._query)}let c=Yu(a);return oT(c,o,s,i)}function EP(r,e){let t=Yu(r);return cT(t,e)}function wT(r,e,t){let n=t.docs.get(e._key),s=new Gu(r);return new xr(r,s,e._key,n,new Or(t.hasPendingWrites,t.fromCache),e.converter)}function DT(r){return r=Ii(r,ns),Yu(r),new gC(r,e=>EP(r,e))}/**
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
 */var fT="@firebase/firestore",pT="4.21.0";(function(e,t=!0){Jw(Tr),Ir(new tn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new ns(new $l(n.getProvider("auth-internal")),new zl(a,n.getProvider("app-check-internal")),sD(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),fn(fT,pT,e),fn(fT,pT,"esm2020")})();var ct=r=>document.getElementById(r),se=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Zu=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),BB=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),vi=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},et=()=>BB(new Date),Qa=(r,e)=>{let t=vi(r);return t.setDate(t.getDate()+e),BB(t)},ec=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],mC=[1,2,3,4,5,6,0],AT=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],hB=r=>{let e=vi(r);return e.getDate()+" "+AT[e.getMonth()].slice(0,3)+" "+e.getFullYear()},Ai=r=>ec[vi(r).getDay()]+", "+hB(r),Un=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},IT=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},CC=(r,e)=>Math.round((Un(e)-Un(r))/60*100)/100,Gn=r=>String(Math.round(r*100)/100),_n=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),fr=(r,e)=>(r||"").localeCompare(e||""),EC={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",cuti:"Cuti",batal:"Kelas batal"},TT=["Cuti sakit","Cuti kecemasan","Cuti tahunan","Lain-lain"],_C={masa:"Ketepatan masa",sedia:"Persediaan mengajar",libat:"Penglibatan murid",maju:"Kemajuan murid",komu:"Komunikasi dengan pusat"},bT=[["utama","Ringkasan"],["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["cuti","Cuti & ganti"],["bayar","Bayaran"],["prestasi","Prestasi"]];function vT({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrCuti:new Map,hrSesi:new Map,hrPrestasi:new Map},s={},i={},a=()=>bT.some(([D])=>D===location.hash.slice(1))?location.hash.slice(1):"utama",o=D=>{c=D,a()!==D&&(location.hash=D),kt(),scrollTo(0,0)},c=a(),l="aktif",h="",d=et(),p=et().slice(0,7),E="",g=null,O=0,V=Qa(et(),-100).slice(0,8)+"01",W=(D,N)=>Ti(r,"data",e,D,N);function ee(D){i[D]?.(),s[D]={ok:!1,pend:!1};let N=Ju(r,"data",e,D);i[D]=lB(D==="hrSesi"?gT(N,mT("tarikh",">=",V)):N,{includeMetadataChanges:!0},P=>{n[D]=new Map(P.docs.map(w=>[w.id,w.data()])),s[D]={ok:!P.metadata.fromCache,pend:P.metadata.hasPendingWrites},Kn()},P=>{s[D]={ok:!1,pend:!1,ralat:P.code},Kn()})}let Y=D=>{D<V&&(V=D.slice(0,8)+"01",i.hrSesi&&ee("hrSesi"))};function de(){i.hrGuru||Object.keys(n).forEach(ee)}let Ce=D=>{ct("hrMsg").textContent=D};function fe(D,N){let P=DT(r);D.forEach(w=>w(P)),N&&Ce(N),P.commit().catch(w=>Ce(w.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+w.code+"). Cuba lagi."))}function A(){let D=new Map(t().map(P=>[P.emel,P])),N=[];for(let[P,w]of n.hrGuru){let G=w.emel&&D.get(w.emel);G&&D.delete(w.emel),N.push({...w,id:P,akses:!!G,aktif:G?!!G.aktif:w.aktif!==!1,lengkap:!0})}for(let P of D.values())N.push({id:P.emel,emel:P.emel,nama:P.nama||P.emel,akses:!0,aktif:!!P.aktif,lengkap:!1});return N.sort((P,w)=>fr(P.nama,w.nama))}let y=[],I=D=>y.find(N=>N.id===D),b=D=>I(D)?.nama||(D?"Guru dipadam":"Belum ditugaskan"),v=()=>[...n.hrKelas].map(([D,N])=>({...N,id:D,hari:N.hari||[]})).sort((D,N)=>fr(D.mula,N.mula)||fr(D.nama,N.nama)),x=(D,N)=>[...n.hrCuti.values()].find(P=>P.guru===D&&P.dari<=N&&N<=P.hingga),T=(D,N)=>Un(D.mula)<Un(N.tamat)&&Un(N.mula)<Un(D.tamat),lt={rendah:"Sekolah rendah",menengah:"Sekolah menengah"},yn=D=>lt[D.tahap]?D.tahap:/tingkatan|menengah/i.test(D.nama||"")?"menengah":"rendah",us=(D,N)=>(N==="menengah"?D?.kadarM||D?.kadar:D?.kadar||D?.kadarM)||0,rc=D=>Ne("fP","Kadar bayaran",`<select id="fP">${Object.entries(lt).map(([N,P])=>`<option value="${N}"${N===D?" selected":""}>${P}</option>`).join("")}</select>`,"full"),Hn=(D,N)=>D.mula===N.mula&&D.tamat===N.tamat,cs=(D,N)=>D.guru?N.filter(P=>P.id!==D.id&&P.guru===D.guru&&P.hari.some(w=>D.hari.includes(w))&&T(P,D)):[],Za=(D,N)=>cs(D,N).filter(P=>!Hn(P,D)),eo=(D,N)=>cs(D,N).filter(P=>Hn(P,D));function pr(D,N=v(),P=null){let w=vi(D).getDay(),G=[],k=new Set;P??=[...n.hrSesi].filter(([,ie])=>ie.tarikh===D);let z=new Map(P),_e=(ie,oe,ce)=>{let We=oe?.status?oe:ce,Ae={id:ie,tarikh:D,kelas:ce?.id||oe?.kelas||"",nama:oe?.status?oe.nama:ce.nama,guru:We.guru||"",mula:We.mula,tamat:We.tamat,luar:!!oe?.luar,ganti:oe?.ganti||"",tanda:!!oe?.status,tahap:yn(We)};Ae.status=oe?.status||(x(Ae.guru,D)?"cuti":""),Ae.jam=oe&&oe.mula===Ae.mula&&oe.tamat===Ae.tamat?oe.jam:CC(Ae.mula,Ae.tamat),Ae.ajar=Ae.status==="hadir"||Ae.status==="lewat"?Ae.guru:Ae.status==="tidak"||Ae.status==="cuti"?Ae.ganti:"",Ae.kadar=oe?.kadar&&oe.kadarGuru===Ae.ajar?oe.kadar:us(I(Ae.ajar),Ae.tahap),Ae.sen=Ae.ajar?Math.round(Ae.jam*Ae.kadar*100):0,k.add(ie),G.push(Ae)};for(let ie of N)if(ie.hari.includes(w)&&(!ie.sejak||ie.sejak<=D)){let oe=D+"_"+ie.id;_e(oe,z.get(oe),ie)}for(let[ie,oe]of P)!k.has(ie)&&oe.status&&_e(ie,oe,null);G.sort((ie,oe)=>fr(ie.mula,oe.mula)||fr(ie.nama,oe.nama));for(let ie of G){let oe=ie.ajar?G.filter(ce=>ce.ajar===ie.ajar&&Hn(ce,ie)).reduce((ce,We)=>We.kadar>ce.kadar?We:ce):ie;ie.gabung=oe===ie?"":oe.nama,ie.kira=ie.ajar&&oe===ie?ie.jam:0,oe!==ie&&(ie.sen=0)}return G}function Si(D,N){let P=v(),w=new Map,G=[];for(let k of n.hrSesi){let z=k[1].tarikh;z>=D&&z<=N&&(w.get(z)||w.set(z,[]).get(z)).push(k)}for(let k=D;k<=N;k=Qa(k,1))G.push(...pr(k,P,w.get(k)||[]));return G}function wn(D,N,P){let w={...D,...N},G=w.status==="hadir"||w.status==="lewat"?w.guru:w.status==="tidak"||w.status==="cuti"?w.ganti:"";!D.tanda&&N.status===void 0&&(w.status="");let k=n.hrSesi.get(D.id),z=G?k?.kadar&&k.kadarGuru===G?k.kadar:us(I(G),w.tahap):0,_e={tarikh:w.tarikh,kelas:w.kelas,nama:w.nama,guru:w.guru,mula:w.mula,tamat:w.tamat,status:w.status,ganti:w.ganti||"",tahap:w.tahap,jam:w.jam,kadar:z,kadarGuru:z?G:"",luar:w.luar};return ie=>ie.set(W("hrSesi",D.id),_e)}let jn=(D,N,P=y.filter(w=>w.aktif||w.id===D))=>`<option value="">${N}</option>`+P.map(w=>`<option value="${se(w.id)}"${w.id===D?" selected":""}>${se(w.nama)}${w.aktif?"":" (tidak aktif)"}</option>`).join("")+(D&&!I(D)?`<option value="${se(D)}" selected>Guru dipadam</option>`:"");function Ri(D,N){let P=y.filter(w=>w.aktif&&w.id!==D.guru||w.id===D.ganti);return`<select data-ganti="${se(D.id)}" data-f="ganti${se(D.id)}" aria-label="Guru ganti untuk ${se(D.nama)}, ${hB(D.tarikh)}"><option value="">Tiada guru ganti</option>`+P.map(w=>{let G=N.some(z=>z.id!==D.id&&T(z,D)&&!(Hn(z,D)&&z.guru===D.guru)&&(z.ajar===w.id||!z.status&&z.guru===w.id)),k=x(w.id,D.tarikh);return`<option value="${se(w.id)}"${w.id===D.ganti?" selected":""}>${se(w.nama)}${k?" (sedang cuti)":G?" (ada kelas lain)":""}</option>`}).join("")+(D.ganti&&!I(D.ganti)?`<option value="${se(D.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let en=(D,N)=>`<div class="stat"><b>${D}</b><span>${N}</span></div>`,ht=(D,N="")=>`<span class="htag ${N}">${D}</span>`,Bn=D=>IT(D.mula)+" \u2013 "+IT(D.tamat),qn=D=>`<p class="card">${D}</p>`,pB={utama(){let D=et(),N=pr(D),P=v(),{L:w,baki:G}=gr(D.slice(0,7)),k=y.filter(ce=>ce.aktif),z=[...n.hrCuti.values()].filter(ce=>ce.hingga>=D&&ce.dari<=Qa(D,7)).sort((ce,We)=>fr(ce.dari,We.dari)),_e=P.filter(ce=>!I(ce.guru)?.aktif).length,ie=k.filter(ce=>!us(ce)).length,oe=[];return G&&oe.push([`${G} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"',"Tanda"]),_e&&oe.push([`${_e} kelas perlu guru`,'data-papar="jadual"',"Tugaskan"]),ie&&oe.push([`${ie} guru aktif belum ada kadar sejam`,'data-papar="guru"',"Lengkapkan"]),P.length||oe.push(["Belum ada kelas dalam jadual",'data-papar="jadual"',"Tambah kelas"]),`<div class="stats">${en(k.length,"guru aktif")}${en(N.length,"kelas hari ini")}${en(k.filter(ce=>x(ce.id,D)).length,"guru cuti hari ini")}${en(_n(w.reduce((ce,We)=>ce+We.sen,0)),"bayaran "+ls(D.slice(0,7))+" setakat ini")}</div>
  <div class="hgrid" style="margin-top:24px">${oe.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${oe.map(([ce,We,Ae])=>`<div class="hganti hlaku"><span>${ce}</span><button class="hpaut" type="button" ${We}>${Ae}</button></div>`).join("")}</div></article>`:""}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${N.map(ce=>`<div class="hganti hlaku"><div><b>${se(ce.nama)}</b><div class="small">${Bn(ce)} \xB7 ${se(b(ce.guru))}${ce.ajar&&ce.ajar!==ce.guru?", diganti "+se(b(ce.ajar)):""}</div></div>${ht(EC[ce.status]||"Belum ditanda",ce.status==="hadir"?"ok":ce.status==="tidak"?"me":ce.status?"am":"")}</div>`).join("")||'<p class="small">Tiada kelas hari ini.</p>'}</div>${N.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':""}</article>
  <article class="hkad"><h3>Cuti dalam 7 hari</h3><div>${z.map(ce=>`<div class="hganti hlaku"><div><b>${se(b(ce.guru))}</b><div class="small">${Ai(ce.dari)}${ce.hingga>ce.dari?" hingga "+Ai(ce.hingga):""}</div></div>${ht(se(ce.jenis),"am")}</div>`).join("")||'<p class="small">Tiada cuti.</p>'}</div><div class="acts"><button class="btn alt" type="button" data-papar="cuti">Urus cuti</button></div></article></div>`},guru(){let D=v(),N=y.filter(k=>k.aktif),P=y.length-N.length,w=y.filter(k=>l==="semua"||k.aktif===(l==="aktif")),G=et();return`<div class="stats">${en(N.length,"guru aktif")}${en(P,"guru tidak aktif")}${en(D.length,"kelas")}${en(D.filter(k=>!I(k.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([k,z])=>`<button type="button" data-tapis="${k}" data-f="t${k}" aria-pressed="${l===k}">${z}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${w.map(k=>{let z=D.filter(oe=>oe.guru===k.id),_e=[...new Set(z.flatMap(oe=>oe.hari.map(ce=>ce+" "+oe.mula+" "+oe.tamat)))].reduce((oe,ce)=>oe+CC(...ce.split(" ").slice(1)),0),ie=x(k.id,G);return`<article class="hkad"><div class="hkh"><h3>${se(k.nama)}</h3>${k.aktif?ht("Aktif","ok"):ht("Tidak aktif")}${ie?ht("Cuti hari ini","am"):""}</div>
   <dl><dt>Subjek</dt><dd>${se(k.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${k.tel?`<a href="tel:${se(k.tel.replace(/[^\d+]/g,""))}">${se(k.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${us(k)?k.kadar&&k.kadarM&&k.kadar!==k.kadarM?`Rendah ${_n(Math.round(k.kadar*100))}<br>Menengah ${_n(Math.round(k.kadarM*100))}`:_n(Math.round(us(k)*100))+' <span class="small">(rendah dan menengah)</span>':"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${z.length?z.map(oe=>se(oe.nama)).join(", ")+` <span class="small">(${Gn(_e)} jam seminggu)</span>`:"Belum ditugaskan"}</dd><dt>App bacaan</dt><dd>${k.akses?se(k.emel):"Tiada"}</dd>${k.catatan?`<dt>Catatan</dt><dd>${se(k.catatan)}</dd>`:""}</dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${se(k.id)}">${k.lengkap?"Edit":"Lengkapkan maklumat"}</button>${k.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${se(k.id)}">Tugaskan kelas</button>`:""}<button class="${k.aktif?"del":"btn"}" type="button" data-status="${se(k.id)}">${k.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${w.length?"":qn(y.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){let D=v(),N=D.filter(P=>!h||(h==="-"?!I(P.guru)?.aktif:P.guru===h));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${y.map(P=>`<option value="${se(P.id)}"${h===P.id?" selected":""}>${se(P.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${N.length?`<div class="hminggu">${mC.map(P=>{let w=N.filter(G=>G.hari.includes(P));return`<div class="hhari${w.length?"":" kos"}"><h3>${ec[P]}</h3>${w.map(G=>{let k=I(G.guru),z=Za({...G,hari:[P]},D);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${se(G.id)}" aria-label="Edit ${se(G.nama)}, ${ec[P]} ${Bn(G)}, ${se(b(G.guru))}"><span class="small">${Bn(G)}</span><b>${se(G.nama)}</b><span>${se(b(G.guru))}</span>${G.guru&&!k?.aktif||!G.guru?ht("Perlu guru","me"):""}${z.length?ht("Bertindih","me"):""}${eo({...G,hari:[P]},D).length?ht("Gabungan","am"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:qn(D.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let D=pr(d),N=D.filter(w=>!w.status&&I(w.guru)?.aktif).length,P=d>et();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${d}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${d!==et()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${Ai(d)}</h2>${P&&D.length?'<p class="small">Tarikh ini belum tiba. Guru ganti boleh dipilih awal bagi guru yang cuti.</p>':""}
  ${N&&!P?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${N} yang belum ditanda sebagai hadir</button></div>`:""}
  ${D.map(w=>`<article class="hrow"><div class="hinfo"><span class="small">${Bn(w)}</span><b>${se(w.nama)}</b><span>${se(b(w.guru))} ${w.luar?ht("Luar jadual"):""}${!w.tanda&&w.status==="cuti"?ht("Dalam senarai cuti","am"):""}${!w.tanda&&!I(w.guru)?.aktif?ht("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${se(b(w.guru))} untuk ${se(w.nama)}">${Object.entries(EC).map(([G,k])=>`<button type="button" data-tanda="${G}" data-s="${se(w.id)}" data-f="${G+se(w.id)}" aria-pressed="${w.status===G}"${P&&G!=="cuti"&&G!=="batal"?" disabled":""}>${k}</button>`).join("")}</div>
   <div class="hlagi">${w.status==="tidak"||w.status==="cuti"?`<div><span class="lbl">Guru ganti</span>${Ri(w,D)}</div>`:""}${w.gabung?`<p class="small">${se(b(w.ajar))}: kelas gabungan dengan ${se(w.gabung)}. Bayaran dikira sekali sahaja.</p>`:w.ajar?`<div class="hjam"><label class="lbl" for="j${se(w.id)}">Jam dibayar</label><input id="j${se(w.id)}" data-jam="${se(w.id)}" data-f="j${se(w.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${Gn(w.jam)}"></div><p class="small">${se(b(w.ajar))}: ${w.kadar?`${Gn(w.jam)} jam \xD7 ${_n(Math.round(w.kadar*100))} = <b>${_n(w.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||qn("Tiada kelas dalam jadual pada hari ini.")}`},cuti(){let D=et(),N=[...n.hrCuti].map(([k,z])=>({...z,id:k})).sort((k,z)=>fr(z.dari,k.dari)),P=N.filter(k=>k.hingga>=D).reverse(),w=N.filter(k=>k.hingga<D),G=(k,z)=>{let _e=Math.round((vi(k.hingga)-vi(k.dari))/864e5)+1,ie=[];if(z){let oe=k.dari<D?D:k.dari,ce=Qa(oe,59),We=k.hingga<ce?k.hingga:ce,Ae=Si(oe,We);ie=Ae.filter(je=>je.guru===k.guru&&je.status==="cuti").map(je=>[je,Ae.filter($n=>$n.tarikh===je.tarikh)])}return`<article class="hkad"><div class="hkh"><h3>${se(b(k.guru))}</h3>${ht(se(k.jenis),"am")}${k.dari<=D&&D<=k.hingga?ht("Sedang cuti","me"):""}</div><p>${Ai(k.dari)}${_e>1?" hingga "+Ai(k.hingga):""} <span class="small">(${_e} hari)</span></p>${k.sebab?`<p class="small">${se(k.sebab)}</p>`:""}
   ${z?`<h4>Kelas ganti</h4>${ie.map(([oe,ce])=>`<div class="hganti"><div><b>${se(oe.nama)}</b><div class="small">${Ai(oe.tarikh)}, ${Bn(oe)}</div></div>${Ri(oe,ce)}</div>`).join("")||'<p class="small">Tiada kelas terlibat.</p>'}`:""}
   <div class="acts"><button class="btn alt" type="button" data-borang="cuti" data-id="${se(k.id)}">Edit</button><button class="del" type="button" data-padam="hrCuti" data-id="${se(k.id)}">Padam</button></div></article>`};return`<div class="hbar"><h2 class="hh2">Cuti semasa dan akan datang</h2><button class="btn" type="button" data-borang="cuti">Rekod cuti</button></div>${P.length?`<div class="hgrid">${P.map(k=>G(k,!0)).join("")}</div>`:qn("Tiada guru bercuti.")}
  ${w.length?`<h2 class="hh2" style="margin-top:28px">Cuti lepas</h2><div class="hgrid">${w.map(k=>G(k,!1)).join("")}</div>`:""}`},bayar(){let{L:D,baki:N}=gr(),P=[],w=new Date;for(let k=0;k<24;k++){let z=new Date(w.getFullYear(),w.getMonth()-k,1);P.push(BB(z).slice(0,7))}let G=D.reduce((k,z)=>[k[0]+z.n,k[1]+z.jam,k[2]+z.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${P.map(k=>`<option value="${k}"${k===p?" selected":""}>${ls(k)}</option>`).join("")}</select></div>${D.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${N?`<p class="card"><b>${N} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${D.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${D.map(k=>`<tr><td><b>${se(b(k.id))}</b></td><td>${k.n}</td><td>${k.ganti}</td><td>${Gn(k.jam)}</td><td><b>${_n(k.sen)}</b>${k.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${se(k.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${G[0]}</td><td>${D.reduce((k,z)=>k+z.ganti,0)}</td><td>${Gn(G[1])}</td><td><b>${_n(G[2])}</b></td><td></td></tr></tfoot></table>`:qn("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam dibayar \xD7 kadar sejam guru yang mengajar. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let D=et(),N=Si(Qa(D,-89),D),P=[...n.hrPrestasi].map(([z,_e])=>({..._e,id:z})).sort((z,_e)=>fr(_e.tarikh,z.tarikh)),w=y.filter(z=>z.aktif),G=(z,_e)=>_e?Math.round(z/_e*100)+"%":"\u2013",k=P.filter(z=>!E||z.guru===E);return`<div class="hbar"><h2 class="hh2">Ringkasan 90 hari lepas</h2><button class="btn" type="button" data-borang="prestasi">Tambah penilaian</button></div>
  ${w.length?`<table class="stack"><thead><tr><th>Guru</th><th>Kehadiran</th><th>Tepat masa</th><th>Jam mengajar</th><th>Kelas ganti diambil</th><th>Penilaian terkini</th></tr></thead><tbody>${w.map(z=>{let _e=N.filter(je=>je.guru===z.id),ie=_e.filter(je=>je.status==="hadir").length,oe=_e.filter(je=>je.status==="lewat").length,ce=_e.filter(je=>je.status==="tidak").length,We=N.filter(je=>je.ajar===z.id),Ae=P.find(je=>je.guru===z.id);return`<tr><td><b>${se(z.nama)}</b></td><td>${G(ie+oe,ie+oe+ce)}</td><td>${G(ie,ie+oe)}</td><td>${Gn(We.reduce((je,$n)=>je+$n.kira,0))}</td><td>${We.filter(je=>je.guru!==z.id&&!je.gabung).length}</td><td>${Ae?to(Ae)+" / 5":"Belum dinilai"}</td></tr>`}).join("")}</tbody></table><p class="small">Cuti dan kelas batal tidak menjejaskan peratus kehadiran.</p>`:qn("Belum ada guru aktif.")}
  <div class="hbar" style="margin-top:28px"><h2 class="hh2">Rekod penilaian</h2><div class="hsel"><label class="lbl" for="hpG">Guru</label><select id="hpG" data-f="hpG">${jn(E,"Semua guru",y)}</select></div></div>
  ${k.length?`<div class="hgrid">${k.map(z=>`<article class="hkad"><div class="hkh"><h3>${se(b(z.guru))}</h3>${ht(to(z)+" / 5","ok")}</div><p class="small">${hB(z.tarikh)}</p><dl class="hn">${Object.entries(_C).map(([_e,ie])=>`<dt>${ie}</dt><dd>${z.nilai?.[_e]||"\u2013"} / 5</dd>`).join("")}</dl>${z.catatan?`<p style="white-space:pre-line">${se(z.catatan)}</p>`:""}<div class="acts"><button class="btn alt" type="button" data-borang="prestasi" data-id="${se(z.id)}">Edit</button><button class="del" type="button" data-padam="hrPrestasi" data-id="${se(z.id)}">Padam</button></div></article>`).join("")}</div>`:qn("Belum ada penilaian.")}`}},to=D=>{let N=Object.values(D.nilai||{}).filter(Boolean);return N.length?(N.reduce((P,w)=>P+w,0)/N.length).toFixed(1):"\u2013"},ls=D=>AT[+D.slice(5)-1]+" "+D.slice(0,4);function gr(D=p){let N=et(),P=D+"-01",w=vi(P),G=BB(new Date(w.getFullYear(),w.getMonth()+1,0)),k=Si(P,G<N?G:N),z=new Map;for(let ie of k)if(ie.ajar){let oe=z.get(ie.ajar)||z.set(ie.ajar,{id:ie.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(ie.ajar);if(oe.S.push(ie),ie.gabung)continue;oe.n++,oe.jam+=ie.kira,oe.sen+=ie.sen,ie.ajar!==ie.guru&&oe.ganti++,ie.kadar||oe.tiada++}let _e=k.filter(ie=>!ie.status&&ie.tarikh<N);return{L:[...z.values()].sort((ie,oe)=>fr(b(ie.id),b(oe.id))),baki:_e.length,pertama:_e[0]?.tarikh}}let Kn=()=>{clearTimeout(O),O=setTimeout(kt,30)};function kt(){if(!document.documentElement.hasAttribute("data-masuk"))return;y=A();let D=Object.values(s).find(w=>w.ralat),N=Object.values(s).some(w=>!w.ok);ct("hrStat").textContent=D?"Data guru tidak dapat dibaca ("+D.ralat+"). Buka semula app.":N?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",ct("hrTab").innerHTML=bT.map(([w,G])=>`<button type="button" data-papar="${w}" data-f="p${w}" ${c===w?'aria-current="page"':""}>${G}</button>`).join("");{let w=document.querySelector("#hrTab [aria-current]"),G=ct("hrTab");w&&G.scrollWidth>G.clientWidth&&(G.scrollLeft=w.offsetLeft-(G.clientWidth-w.offsetWidth)/2)}let P=document.activeElement?.dataset?.f;ct("hrIsi").innerHTML=pB[c](),P&&[...document.querySelectorAll("#guru [data-f]")].find(w=>w.dataset.f===P)?.focus({preventScroll:!0})}let Ne=(D,N,P,w="")=>`<div class="${w}"><label class="lbl" for="${D}">${N}</label>${P}</div>`,sc=D=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${mC.map(N=>`<label><input type="checkbox" name="hari" value="${N}"${D.includes(N)?" checked":""}><span>${ec[N]}</span></label>`).join("")}</fieldset>`;function Ke(D,N,P,w=""){g=P,ct("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${D}</h2><div class="grid2">${N}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${P?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${P?"Batal":"Tutup"}</button>${w}</div></form>`,ct("hrDlg").open||ct("hrDlg").showModal()}let ye=D=>ct(D).value.trim(),hs={guru(D){let N=I(D)||{aktif:!0},P=D&&N.lengkap&&!N.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrCuti.values(),...n.hrPrestasi.values()].some(w=>w.guru===D||w.ganti===D);Ke(D?"Maklumat guru":"Tambah guru",Ne("fN","Nama guru",`<input id="fN" required maxlength="60" value="${se(N.nama)}">`,"full")+Ne("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${se(N.tel)}" placeholder="Contoh: 0123456789">`)+Ne("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${se(N.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+Ne("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${se(N.mula)}">`,"full")+[["fK","Kadar sejam sekolah rendah (RM)",N.kadar,25],["fKM","Kadar sejam sekolah menengah (RM)",N.kadarM,35]].map(([w,G,k,z])=>Ne(w,G,`<input id="${w}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${k||""}" placeholder="Contoh: ${z}">`)).join("")+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'+Ne("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${se(N.emel)}"${N.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(N.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>')+Ne("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${se(N.catatan)}</textarea>`,"full"),()=>{let w=ye("fN"),G=ye("fE").toLowerCase(),k=!!ct("fA")?.checked;if(!w)return"Isi nama guru.";if(G&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(G))return"E-mel tidak lengkap.";if(k&&!G)return"Isi e-mel Google untuk membenarkan log masuk.";if(G&&y.some(ie=>ie.id!==D&&ie.emel===G))return"E-mel ini sudah digunakan oleh guru lain.";if(k&&G===e)return"Ini akaun utama. Ia sudah ada akses.";let z={nama:w,tel:ye("fT"),kadar:Math.round((+ye("fK")||0)*100)/100,kadarM:Math.round((+ye("fKM")||0)*100)/100,subjek:ye("fS"),mula:ye("fM"),emel:G,catatan:ye("fC"),aktif:N.aktif},_e=[ie=>ie.set(W("hrGuru",D||Zu()),z)];(k||N.akses&&w!==N.nama)&&_e.push(ie=>ie.set(Ti(r,"guru",G),{nama:w,aktif:N.aktif})),fe(_e,`Maklumat ${w} disimpan.`+(k?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${G}.`:"")),D||(l="aktif")},P?`<button class="del" type="button" data-padam="hrGuru" data-id="${se(D)}">Padam guru</button>`:"")},tugas(D){let N=I(D),P=v();if(!P.length){hs.kelas("",D);return}Ke("Tugaskan kelas kepada "+se(N.nama),`<fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${P.map(w=>`<label class="hcek"><input type="checkbox" name="kls" value="${se(w.id)}"${w.guru===D?" checked":""}><span><b>${se(w.nama)}</b><br><span class="small">${mC.filter(G=>w.hari.includes(G)).map(G=>ec[G]).join(", ")}, ${Bn(w)}${w.guru===D?"":" \xB7 kini: "+se(b(w.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${se(D)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let w=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(z=>z.value)),G=P.filter(z=>w.has(z.id)!==(z.guru===D)),k=P.map(z=>({...z,guru:w.has(z.id)?D:z.guru===D?"":z.guru}));for(let z of k)if(z.guru===D){let _e=Za(z,k)[0];if(_e)return`Masa bertindih: ${z.nama} dan ${_e.nama}.`}G.length&&fe(G.map(z=>_e=>_e.update(W("hrKelas",z.id),{guru:w.has(z.id)?D:""})),`Tugasan kelas ${N.nama} dikemas kini.`)})},kelas(D,N=""){let P=v().find(w=>w.id===D)||{hari:[],guru:N||(h==="-"?"":h),mula:"20:00",tamat:"21:00",sejak:et()};Ke(D?"Edit kelas":"Tambah kelas",Ne("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${se(P.nama)}" placeholder="Contoh: Phonics A">`,"full")+Ne("fG","Guru",`<select id="fG">${jn(P.guru,"Belum ditugaskan")}</select>`,"full")+rc(yn(P))+sc(P.hari)+Ne("fM","Masa mula",`<input id="fM" type="time" required value="${P.mula}">`)+Ne("fT","Masa tamat",`<input id="fT" type="time" required value="${P.tamat}">`)+Ne("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${se(P.sejak)}">`)+(D?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let w={nama:ye("fN"),guru:ye("fG"),tahap:ye("fP"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(z=>+z.value),mula:ye("fM"),tamat:ye("fT"),sejak:ye("fS")};if(!w.nama)return"Isi nama kelas.";if(!w.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(Un(w.tamat)<=Un(w.mula))return"Masa tamat mesti selepas masa mula.";let G=Za({...w,id:D},v())[0];if(G)return`${b(w.guru)} sudah ada kelas ${G.nama} pada masa ini (${Bn(G)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;let k=eo({...w,id:D},v());fe([z=>z.set(W("hrKelas",D||Zu()),w)],`Kelas ${w.nama} disimpan.`+(k.length?` Kelas gabungan dengan ${k.map(z=>z.nama).join(", ")}, bayaran dikira sekali.`:"")),h="",o("jadual")},D?`<button class="del" type="button" data-padam="hrKelas" data-id="${se(D)}">Padam kelas</button>`:"")},luar(){Ke("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+Ne("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+Ne("fG","Guru yang mengajar",`<select id="fG" required>${jn("","Pilih guru")}</select>`,"full")+rc("rendah")+Ne("fD","Tarikh",`<input id="fD" type="date" required max="${et()}" value="${d>et()?et():d}">`,"full")+Ne("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+Ne("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let D=ye("fD"),N=ye("fM"),P=ye("fT"),w=ye("fG");if(!ye("fN")||!w||!D)return"Lengkapkan semua maklumat.";if(D>et())return"Pilih hari ini atau tarikh yang sudah lepas.";if(Un(P)<=Un(N))return"Masa tamat mesti selepas masa mula.";Y(D);let G={id:D+"_x"+Zu(),tarikh:D,kelas:"",nama:ye("fN"),guru:w,tahap:ye("fP"),mula:N,tamat:P,luar:!0,ganti:"",jam:CC(N,P)};fe([wn(G,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),d=D})},cuti(D){let N=n.hrCuti.get(D)||{dari:et(),hingga:et(),jenis:TT[0]};Ke(D?"Edit cuti":"Rekod cuti",Ne("fG","Guru",`<select id="fG" required>${jn(N.guru||"","Pilih guru")}</select>`,"full")+Ne("fD","Dari",`<input id="fD" type="date" required value="${N.dari}">`)+Ne("fH","Hingga",`<input id="fH" type="date" required value="${N.hingga}">`)+Ne("fJ","Jenis cuti",`<select id="fJ">${TT.map(P=>`<option${P===N.jenis?" selected":""}>${P}</option>`).join("")}</select>`,"full")+Ne("fS","Sebab (pilihan)",`<input id="fS" maxlength="200" value="${se(N.sebab)}">`,"full"),()=>{let P={guru:ye("fG"),dari:ye("fD"),hingga:ye("fH"),jenis:ye("fJ"),sebab:ye("fS")};if(!P.guru)return"Pilih guru.";if(P.hingga<P.dari)return'Tarikh "Hingga" mesti sama atau selepas "Dari".';if([...n.hrCuti].some(([w,G])=>w!==D&&G.guru===P.guru&&G.dari<=P.hingga&&P.dari<=G.hingga))return"Guru ini sudah ada rekod cuti pada tarikh tersebut.";fe([w=>w.set(W("hrCuti",D||Zu()),P)],`Cuti ${b(P.guru)} disimpan. Pilih guru ganti bagi kelas yang terlibat.`)})},prestasi(D){let N=n.hrPrestasi.get(D)||{tarikh:et(),guru:E,nilai:{}};Ke(D?"Edit penilaian":"Tambah penilaian",Ne("fG","Guru",`<select id="fG" required>${jn(N.guru||"","Pilih guru")}</select>`)+Ne("fD","Tarikh",`<input id="fD" type="date" required value="${N.tarikh}">`)+Object.entries(_C).map(([P,w])=>Ne("fn_"+P,w,`<select id="fn_${P}" required><option value="">Pilih</option>${[[5,"Cemerlang"],[4,"Baik"],[3,"Memuaskan"],[2,"Perlu dibaiki"],[1,"Lemah"]].map(([G,k])=>`<option value="${G}"${N.nilai?.[P]===G?" selected":""}>${G} \u2013 ${k}</option>`).join("")}</select>`)).join("")+Ne("fC","Catatan (pilihan)",`<textarea id="fC" rows="3" maxlength="1000">${se(N.catatan)}</textarea>`,"full"),()=>{let P={guru:ye("fG"),tarikh:ye("fD"),nilai:Object.fromEntries(Object.keys(_C).map(w=>[w,+ye("fn_"+w)])),catatan:ye("fC")};if(!P.guru)return"Pilih guru.";fe([w=>w.set(W("hrPrestasi",D||Zu()),P)],`Penilaian ${b(P.guru)} disimpan.`)})}};ct("hrDlg").addEventListener("submit",D=>{D.preventDefault();let N=g?.();if(N){ct("hrErr").textContent=N;return}ct("hrDlg").close(),Kn()});let no=D=>pr(D.slice(0,10)).find(N=>N.id===D),Pi=(D,N)=>D.dataset.sure?!0:(D.dataset.sure=1,D.textContent=N,!1);function gB(){let D=G=>{let k=String(G??"");return/^[=+\-@\t\r]/.test(k)&&(k="'"+k),'"'+k.replace(/"/g,'""')+'"'},{L:N}=gr(),P=[["Guru","Tarikh","Kelas","Kadar bayaran","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)","Catatan"]];for(let G of N){for(let k of G.S)P.push([b(G.id),k.tarikh,k.nama,lt[k.tahap],k.mula+" - "+k.tamat,k.ajar!==k.guru?"Ya, ganti "+b(k.guru):"",Gn(k.kira),k.kadar.toFixed(2),(k.sen/100).toFixed(2),k.gabung?"Gabungan dengan "+k.gabung:""]);P.push([b(G.id),"JUMLAH","","","","",Gn(G.jam),"",(G.sen/100).toFixed(2),""])}let w=document.createElement("a");w.href=URL.createObjectURL(new Blob(["\uFEFF"+P.map(G=>G.map(D).join(",")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),w.download=`bayaran-guru-${p}.csv`,document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(w.href),6e4)}ct("guru").addEventListener("click",D=>{let N=D.target.closest("button");if(!N||N.type==="submit")return;let P=N.dataset;if("tutup"in P){ct("hrDlg").close();return}if(P.borang){hs[P.borang](P.id||"",P.g);return}if(P.papar){Ce(""),P.papar==="hadir"&&(d=et()),o(P.papar);return}if(P.tapis){l=P.tapis,kt();return}if(P.hari){d=P.hari==="0"?et():Qa(d,+P.hari),Y(d),Ce(""),kt();return}if(P.status){let w=I(P.status);if(w.aktif&&!Pi(N,w.akses?"Pasti? Akses app bacaan juga dihentikan":"Pasti nyahaktifkan?"))return;let G=[],k=!w.aktif;w.lengkap&&G.push(_e=>_e.update(W("hrGuru",w.id),{aktif:k})),w.akses&&G.push(_e=>_e.set(Ti(r,"guru",w.emel),{nama:w.nama,aktif:k}));let z=v().filter(_e=>_e.guru===w.id).length;fe(G,k?`${w.nama} kini aktif.`:`${w.nama} kini tidak aktif.`+(z?` ${z} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(P.padam){if(!Pi(N,"Pasti padam?"))return;fe([w=>w.delete(W(P.padam,P.id))],"Rekod dipadam."),ct("hrDlg").open&&ct("hrDlg").close();return}if(P.tanda){let w=no(P.s);if(!w)return;if(!w.tanda&&w.status===P.tanda){Ce("Guru ini dalam senarai cuti. Ubah rekodnya di Cuti & ganti.");return}let G=w.tanda&&w.status===P.tanda;if(G&&w.luar){if(!Pi(N,"Padam sesi ini?"))return;fe([k=>k.delete(W("hrSesi",w.id))],"Sesi luar jadual dipadam.");return}if(!w.guru&&(P.tanda==="hadir"||P.tanda==="lewat")){Ce("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}fe([wn(w,{status:G?"":P.tanda})],G?`Tanda untuk ${w.nama} dibuang.`:`${w.nama}: ${EC[P.tanda]}.`);return}if(N.id==="hSemua"){let w=pr(d).filter(G=>!G.status&&I(G.guru)?.aktif);w.length&&fe(w.map(G=>wn(G,{status:"hadir"})),`${w.length} sesi ditanda hadir.`);return}if(N.id==="hBaki"){let w=gr(c==="utama"?et().slice(0,7):p).pertama;w&&(d=w,o("hadir"));return}if(N.id==="hCsv"){gB();return}if(P.butir){let w=gr().L.find(G=>G.id===P.butir);w&&Ke(`${se(b(w.id))}, ${ls(p)}`,`<div class="full">${w.S.map(G=>`<div class="hganti"><div><b>${se(G.nama)}</b><div class="small">${Ai(G.tarikh)}, ${Bn(G)}${G.ajar!==G.guru?" \xB7 ganti "+se(b(G.guru)):""}</div></div><div class="hka">${G.gabung?'<div class="small">Gabungan,<br>dikira sekali</div>':`<b>${_n(G.sen)}</b><div class="small">${Gn(G.jam)} jam \xD7 ${_n(Math.round(G.kadar*100))}</div>`}</div></div>`).join("")}<div class="hganti"><b>Jumlah (${Gn(w.jam)} jam)</b><b>${_n(w.sen)}</b></div></div>`,null)}}),ct("guru").addEventListener("change",D=>{let N=D.target,P=N.dataset;if(N.id==="hjG")h=N.value,kt();else if(N.id==="hpG")E=N.value,kt();else if(N.id==="hbB")p=N.value,Y(p+"-01"),kt();else if(N.id==="hhT")N.value&&(d=N.value,Y(d),Ce(""),kt());else if(P.ganti){let w=no(P.ganti);w&&fe([wn(w,{ganti:N.value})],N.value?`${b(N.value)} menggantikan ${w.nama} pada ${hB(w.tarikh)}.`:`Guru ganti untuk ${w.nama} dibuang.`)}else if(P.jam){let w=no(P.jam),G=parseFloat(N.value);if(!w||!(G>=0&&G<=24)){Ce("Jam mesti antara 0 hingga 24."),kt();return}fe([wn(w,{jam:Math.round(G*100)/100})],`Jam dibayar untuk ${w.nama} disimpan.`)}});let Bs=()=>{de(),kt()};return addEventListener("hashchange",()=>{let D=a();D!==c&&(c=D,Ce(""),ct("hrDlg").close(),kt(),scrollTo(0,0))}),document.addEventListener("visibilitychange",()=>{document.hidden||Kn()}),addEventListener("online",Kn),addEventListener("offline",Kn),{tengok:Bs,lukis:Kn,pend:()=>Object.values(s).some(D=>D.pend),henti(){Object.values(i).forEach(D=>D());for(let D in i)delete i[D]}}}var _P={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},PT=ed(_P,"pengurusan-guru"),wC=xd(PT),tc=oC(PT,{localCache:ET({tabManager:_T()})}),Kt=r=>document.getElementById(r),NT=document.documentElement,yC="pengurusanGuru_akaun",fB={get(){try{return localStorage.getItem(yC)}catch{return null}},set(r){try{r?localStorage.setItem(yC,r):localStorage.removeItem(yC)}catch{}}},Ya="",ST=[],nc=null,Xa=null;function dB(r,{login:e=!1,out:t=!1,again:n=!1}={}){NT.removeAttribute("data-masuk"),Kt("gTxt").textContent=r,Kt("gIn").hidden=!e,Kt("gOut").hidden=!t,Kt("gAgain").hidden=!n}var yP={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};Kt("gIn").onclick=async()=>{Kt("gErr").textContent="";try{{let r=new Ts;r.setCustomParameters({prompt:"select_account"}),await kd(wC,r)}}catch(r){Kt("gErr").textContent=yP[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};Kt("gAgain").onclick=()=>location.reload();async function wP(){if(Xa?.pend()&&!Kt("outBtn").dataset.sure){Kt("outBtn").dataset.sure=1,Kt("hrMsg").textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}nc?.(),Xa?.henti(),fB.set(null),await Pd(wC);try{await cC(tc),await uC(tc)}catch{}location.reload()}Kt("gOut").onclick=Kt("outBtn").onclick=wP;function DP(){nc?.(),nc=null,Xa?.henti(),fB.set(null),dB(Ya+" tiada akses. App ini hanya untuk akaun utama pusat.",{out:!0,again:!0})}function RT(){nc||(NT.setAttribute("data-masuk",""),Kt("akaun").textContent=Ya,fB.set(Ya),Xa??=vT({db:tc,me:Ya,akses:()=>ST}),nc=lB(Ju(tc,"guru"),r=>{ST=r.docs.map(e=>({emel:e.id,...e.data()})),Xa.lukis()},()=>{}),Xa.tengok())}Rd(wC,async r=>{if(!r){dB("Log masuk dengan akaun utama pusat.",{login:!0});return}Ya=(r.email||"").toLowerCase();let e=fB.get()===Ya;e?RT():dB("Menyemak akses\u2026",{out:!0});try{if((await yT(Ti(tc,"sistem","utama"))).metadata.fromCache)throw{code:"unavailable"};RT()}catch(t){t.code==="permission-denied"?DP():e||dB('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});})();
