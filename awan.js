(()=>{var HE=()=>{};/**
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
 */var KE=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Kb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},$E={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,p=(o&15)<<2|l>>6,E=l&63;c||(E=64,a||(p=64)),n.push(t[h],t[d],t[p],t[E])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(KE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Kb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new QB;let p=i<<2|o>>4;if(n.push(p),l!==64){let E=o<<4&240|l>>2;if(n.push(E),d!==64){let g=l<<6&192|d;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},QB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},$b=function(r){let e=KE(r);return $E.encodeByteArray(e,!0)},XB=function(r){return $b(r).replace(/\./g,"")},Rc=function(r){try{return $E.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function ZB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var Jb=()=>ZB().__FIREBASE_DEFAULTS__,zb=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Wb=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Qb=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,jE=new Set;function zB(r){jE.has(r)||(jE.add(r),console.warn(`[@firebase/util] ${r}`))}function Yb(r){if(typeof r!="string")return!1;let e=Qb.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function Xb(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(zB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!Wb.test(t))zB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];Yb(s)||(zB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var Zb=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Rc(r[1]);return e?Xb(JSON.parse(e)):void 0},Pc=()=>{try{return HE()||Jb()||zb()||Zb()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},JE=r=>Pc()?.emulatorHosts?.[r];var ed=()=>Pc()?.config,td=r=>Pc()?.[`_${r}`];/**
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
 */var Hi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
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
 */function Qe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function zE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Qe())}function WE(){let r=Pc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function QE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function YE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function XE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ZE(){let r=Qe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function nd(){return!WE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function rd(){return!WE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Nc(){try{return typeof indexedDB=="object"}catch{return!1}}function e_(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var e0="FirebaseError",qt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=e0,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ir.prototype.create)}},ir=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?t0(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new qt(s,o,n)}};function t0(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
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
 */function t_(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function Dn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(qE(i)&&qE(a)){if(!Dn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function qE(r){return r!==null&&typeof r=="object"}/**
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
 */function ji(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function qi(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ki(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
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
 */function n_(r,e){let t=new YB(r,e);return t.subscribe.bind(t)}var YB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");n0(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=WB),s.error===void 0&&(s.error=WB),s.complete===void 0&&(s.complete=WB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function n0(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function WB(){}/**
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
 */var EN=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Ss(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Oc(r){return(await fetch(r,{credentials:"include"})).ok}/**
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
 */var hn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Rs="[DEFAULT]";/**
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
 */var sd=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Hi;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(s0(e))try{this.getOrInitializeService({instanceIdentifier:Rs})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Rs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Rs){return this.instances.has(e)}getOptions(e=Rs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:r0(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Rs){return this.component?this.component.multipleInstances?e:Rs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function r0(r){return r===Rs?void 0:r}function s0(r){return r.instantiationMode==="EAGER"}/**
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
 */var kc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new sd(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var r_;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(r_||(r_={}));var s_;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(s_||(s_={}));/**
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
 */var i0=[],Ie;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Ie||(Ie={}));var a0={debug:Ie.DEBUG,verbose:Ie.VERBOSE,info:Ie.INFO,warn:Ie.WARN,error:Ie.ERROR,silent:Ie.SILENT},o0=Ie.INFO,u0={[Ie.DEBUG]:"log",[Ie.VERBOSE]:"log",[Ie.INFO]:"info",[Ie.WARN]:"warn",[Ie.ERROR]:"error"},c0=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=u0[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},kr=class{constructor(e){this.name=e,this._logLevel=o0,this._logHandler=c0,this._userLogHandler=null,i0.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?a0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ie.DEBUG,...e),this._logHandler(this,Ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ie.VERBOSE,...e),this._logHandler(this,Ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ie.INFO,...e),this._logHandler(this,Ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ie.WARN,...e),this._logHandler(this,Ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ie.ERROR,...e),this._logHandler(this,Ie.ERROR,...e)}};var l0=(r,e)=>e.some(t=>r instanceof t),i_,a_;function h0(){return i_||(i_=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function B0(){return a_||(a_=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var o_=new WeakMap,ad=new WeakMap,u_=new WeakMap,id=new WeakMap,ud=new WeakMap;function d0(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(xn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&o_.set(t,r)}).catch(()=>{}),ud.set(e,r),e}function f0(r){if(ad.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});ad.set(r,e)}var od={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return ad.get(r);if(e==="objectStoreNames")return r.objectStoreNames||u_.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return xn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function c_(r){od=r(od)}function p0(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(xc(this),e,...t);return u_.set(n,e.sort?e.sort():[e]),xn(n)}:B0().includes(r)?function(...e){return r.apply(xc(this),e),xn(o_.get(this))}:function(...e){return xn(r.apply(xc(this),e))}}function g0(r){return typeof r=="function"?p0(r):(r instanceof IDBTransaction&&f0(r),l0(r,h0())?new Proxy(r,od):r)}function xn(r){if(r instanceof IDBRequest)return d0(r);if(id.has(r))return id.get(r);let e=g0(r);return e!==r&&(id.set(r,e),ud.set(e,r)),e}var xc=r=>ud.get(r);function h_(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=xn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(xn(a.result),c.oldVersion,c.newVersion,xn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var m0=["get","getKey","getAll","getAllKeys","count"],C0=["put","add","delete","clear"],cd=new Map;function l_(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(cd.get(e))return cd.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=C0.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||m0.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return cd.set(e,i),i}c_(r=>({...r,get:(e,t,n)=>l_(e,t)||r.get(e,t,n),has:(e,t)=>!!l_(e,t)||r.has(e,t)}));/**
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
 */var hd=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(E0(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function E0(r){return r.getComponent()?.type==="VERSION"}var Bd="@firebase/app",B_="0.16.8";/**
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
 */var Fn=new kr("@firebase/app"),_0="@firebase/app-compat",y0="@firebase/analytics-compat",w0="@firebase/analytics",D0="@firebase/app-check-compat",I0="@firebase/app-check",T0="@firebase/auth",b0="@firebase/auth-compat",A0="@firebase/crashlytics",v0="@firebase/database",S0="@firebase/data-connect",R0="@firebase/database-compat",P0="@firebase/functions",N0="@firebase/functions-compat",O0="@firebase/installations",k0="@firebase/installations-compat",x0="@firebase/messaging",F0="@firebase/messaging-compat",L0="@firebase/performance",V0="@firebase/performance-compat",M0="@firebase/remote-config",G0="@firebase/remote-config-compat",U0="@firebase/storage",H0="@firebase/storage-compat",j0="@firebase/firestore",q0="@firebase/ai",K0="@firebase/firestore-compat",$0="firebase",J0="13.5.0";/**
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
 */var Lc="[DEFAULT]",z0={[Bd]:"fire-core",[_0]:"fire-core-compat",[w0]:"fire-analytics",[y0]:"fire-analytics-compat",[I0]:"fire-app-check",[D0]:"fire-app-check-compat",[T0]:"fire-auth",[b0]:"fire-auth-compat",[A0]:"fire-cls",[v0]:"fire-rtdb",[S0]:"fire-data-connect",[R0]:"fire-rtdb-compat",[P0]:"fire-fn",[N0]:"fire-fn-compat",[O0]:"fire-iid",[k0]:"fire-iid-compat",[x0]:"fire-fcm",[F0]:"fire-fcm-compat",[L0]:"fire-perf",[V0]:"fire-perf-compat",[M0]:"fire-rc",[G0]:"fire-rc-compat",[U0]:"fire-gcs",[H0]:"fire-gcs-compat",[j0]:"fire-fst",[K0]:"fire-fst-compat",[q0]:"fire-vertex","fire-js":"fire-js",[$0]:"fire-js-all"};/**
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
 */var Vc=new Map,W0=new Map,dd=new Map;function d_(r,e){try{r.container.addComponent(e)}catch(t){Fn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function xr(r){let e=r.name;if(dd.has(e))return Fn.debug(`There were multiple attempts to register component ${e}.`),!1;dd.set(e,r);for(let t of Vc.values())d_(t,r);for(let t of W0.values())d_(t,r);return!0}function $i(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function m_(r,e,t=Lc){$i(r,e).clearInstance(t)}function Zt(r){return r==null?!1:r.settings!==void 0}/**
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
 */var Q0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ar=new ir("app","Firebase",Q0);/**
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
 */var fd=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new hn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ar.create("app-deleted",{appName:this._name})}};/**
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
 */var Fr=J0;function Cd(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Lc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw ar.create("bad-app-name",{appName:String(s)});if(t||(t=ed()),!t)throw ar.create("no-options");let i=Vc.get(s);if(i)if(Dn(t,i.options)){if(Dn(n,i.config))return i;throw ar.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw ar.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new kc(s);for(let c of dd.values())a.addComponent(c);let o=new fd(t,n,a);return Vc.set(s,o),o}function Ed(r=Lc){let e=Vc.get(r);if(!e&&r===Lc&&ed())return Cd();if(!e)throw ar.create("no-app",{appName:r});return e}function In(r,e,t){let n=z0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Fn.warn(a.join(" "));return}xr(new hn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var Y0="firebase-heartbeat-database",X0=1,bo="firebase-heartbeat-store",ld=null;function C_(){return ld||(ld=h_(Y0,X0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(bo)}catch(t){console.warn(t)}}}}).catch(r=>{throw ar.create("idb-open",{originalErrorMessage:r.message})})),ld}async function Z0(r){try{let t=(await C_()).transaction(bo),n=await t.objectStore(bo).get(E_(r));return await t.done,n}catch(e){if(e instanceof qt)Fn.warn(e.message);else{let t=ar.create("idb-get",{originalErrorMessage:e?.message});Fn.warn(t.message)}}}async function f_(r,e){try{let n=(await C_()).transaction(bo,"readwrite");await n.objectStore(bo).put(e,E_(r)),await n.done}catch(t){if(t instanceof qt)Fn.warn(t.message);else{let n=ar.create("idb-set",{originalErrorMessage:t?.message});Fn.warn(n.message)}}}function E_(r){return`${r.name}!${r.options.appId}`}/**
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
 */var eA=1024,tA=30,pd=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new gd(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=p_();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>tA){let s=rA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Fn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=p_(),{heartbeatsToSend:t,unsentEntries:n}=nA(this._heartbeatsCache.heartbeats),s=XB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Fn.warn(e),""}}};function p_(){return new Date().toISOString().substring(0,10)}function nA(r,e=eA){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),g_(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),g_(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var gd=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Nc()?e_().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Z0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return f_(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return f_(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function g_(r){return XB(JSON.stringify({version:2,heartbeats:r})).length}function rA(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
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
 */function sA(r){xr(new hn("platform-logger",e=>new hd(e),"PRIVATE")),xr(new hn("heartbeat",e=>new pd(e),"PRIVATE")),In(Bd,B_,r),In(Bd,B_,"esm2020"),In("fire-js","")}/**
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
 */var md="firebase-js-sdk-policy",iA=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Fc,__=!1;function y_(r){if(!iA.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function aA(){if(Fc===void 0){Fc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Fc=r.createPolicy(md,{createScriptURL:y_})}catch{__=!0}}return Fc}function w_(r,e){y_(e);let t=aA();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw __&&Fn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${md}" Trusted Types policy. To fix this, add "${md}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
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
 */sA("");var oA="firebase",uA="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */In(oA,uA,"app");/**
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
 */function j_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var q_=j_,K_=new ir("auth","Firebase",j_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kc=new kr("@firebase/auth");function So(r,...e){Kc.logLevel<=Ie.WARN&&Kc.warn(`Auth (${Fr}): ${r}`,...e)}function Gc(r,...e){Kc.logLevel<=Ie.ERROR&&Kc.error(`Auth (${Fr}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tn(r,...e){throw jd(r,...e)}function Bn(r,...e){return jd(r,...e)}function xo(r,e,t){let n={...q_(),[e]:t};return new ir("auth","Firebase",n).create(e,{appName:r.name})}function Ps(r){return xo(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function cA(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&Tn(r,"argument-error"),xo(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function jd(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return K_.create(r,...e)}function le(r,e,...t){if(!r)throw jd(e,...t)}function Ln(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Gc(e),new Error(e)}function Ns(r,e){r||Ln(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bd(){return typeof self<"u"&&self.location?.href||""}function lA(){return D_()==="http:"||D_()==="https:"}function D_(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(lA()||YE()||"connection"in navigator)?navigator.onLine:!0}function BA(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Os=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ns(t>e,"Short delay should be less than long delay!"),this.isMobile=zE()||XE()}get(){return hA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qd(r,e){Ns(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $c=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ln("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ln("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ln("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],pA=new Os(3e4,6e4),$_=new WeakMap;function gA(r){return r instanceof qt?$_.get(r):void 0}function ht(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function St(r,e,t,n,s={}){return J_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=ji({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return QE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Ss(r.emulatorConfig.host)&&(l.credentials="include"),$c.fetch()(await z_(r,r.config.apiHost,t,o),l)})}async function J_(r,e,t){r._canInitEmulator=!1;let n={...dA,...e};try{let s=new Ad(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw vo(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=vo(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=vo(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=vo(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?xo(r,d,l):Bn(r,d)}throw i.ok||$_.set(h,i.status),h}}catch(s){if(s instanceof qt)throw s;Tn(r,"network-request-failed",{message:String(s)})}}async function Ms(r,e,t,n,s={}){let i=await St(r,e,t,n,s);return"mfaPendingCredential"in i&&Tn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function z_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?qd(r.config,s):`${r.config.apiScheme}://${s}`;return fA.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function mA(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ad=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Bn(this.auth,"network-request-failed")),pA.get())})}};function vo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Bn(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I_(r){return r!==void 0&&r.enterprise!==void 0}var Jc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return mA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function W_(r,e){return St(r,"GET","/v2/recaptchaConfig",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CA(r,e){return St(r,"POST","/v1/accounts:delete",e)}async function zc(r,e){return St(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ro(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Q_(r,e=!1){let t=$e(r),n=await t.getIdToken(e),s=Kd(n);le(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Ro(_d(s.auth_time)),issuedAtTime:Ro(_d(s.iat)),expirationTime:Ro(_d(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function _d(r){return Number(r)*1e3}function Kd(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Gc("JWT malformed, contained fewer than 3 sections"),null;try{let s=Rc(t);return s?JSON.parse(s):(Gc("Failed to decode base64 JWT payload"),null)}catch(s){return Gc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function T_(r){let e=Kd(r);return le(e,"internal-error"),le(typeof e.exp<"u","internal-error"),le(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fo(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw $d(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function $d(r){return r instanceof qt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if($d(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=gA(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ro(this.lastLoginAt),this.creationTime=Ro(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function Wc(r){let e=r.auth,t=await r.getIdToken(),n=await Fo(r,zc(e,{idToken:t}));le(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?X_(s.providerUserInfo):[],a=EA(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Lo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function Y_(r){let e=$e(r);await Wc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function EA(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function X_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _A(r,e){let t=await J_(r,{},async()=>{let n=ji({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await z_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&Ss(r.emulatorConfig.host)&&(c.credentials="include"),$c.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function yA(r,e){return St(r,"POST","/v2/accounts:revokeToken",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){le(e.idToken,"internal-error"),le(typeof e.idToken<"u","internal-error"),le(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):T_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){le(e.length!==0,"internal-error");let t=T_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(le(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await _A(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(le(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(le(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(le(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Ln("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lr(r,e){le(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var or=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new vd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Lo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Fo(this,this.stsTokenManager.getToken(this.auth,e));if(le(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){So(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return Q_(this,e)}reload(){return Y_(this)}_assign(e){this!==e&&(le(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){le(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Wc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Zt(this.auth.app))return Promise.reject(Ps(this.auth));let e=await this.getIdToken();return await Fo(this,CA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:p,isAnonymous:E,providerData:g,stsTokenManager:P}=t;le(d&&P,e,"internal-error");let F=Po.fromJSON(this.name,P);le(typeof d=="string",e,"internal-error"),Lr(n,e.name),Lr(s,e.name),le(typeof p=="boolean",e,"internal-error"),le(typeof E=="boolean",e,"internal-error"),Lr(i,e.name),Lr(a,e.name),Lr(o,e.name),Lr(c,e.name),Lr(l,e.name),Lr(h,e.name);let $=new r({uid:d,auth:e,email:s,emailVerified:p,displayName:n,isAnonymous:E,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:F,createdAt:l,lastLoginAt:h});return g&&Array.isArray(g)&&($.providerData=g.map(ee=>({...ee}))),c&&($._redirectEventId=c),$}static async _fromIdTokenResponse(e,t,n=!1){let s=new Po;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Wc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];le(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?X_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new Po;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Lo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var b_=new Map;function ur(r){Ns(r instanceof Function,"Expected a class definition");let e=b_.get(r);return e?(Ns(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,b_.set(r,e),e)}/**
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
 */var Qc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Qc.type="NONE";var Sd=Qc;/**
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
 */function Uc(r,e,t){return`firebase:${r}:${e}:${t}`}var No=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Uc(this.userKey,i.apiKey,a),this.fullPersistenceKey=Uc("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:or._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await zc(this.auth,{idToken:e}).catch(()=>{});return t?or._fromGetAccountInfoResponse(this.auth,t,e):null}return or._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(ur(Sd),e,n);let s=Uc(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let g of t){let P=null;try{P=await g._get(s)}catch{o.add(g);continue}if(P)try{let F;if(typeof P=="string"){let $=await zc(e,{idToken:P}).catch(()=>{});if(!$)break;F=await or._fromGetAccountInfoResponse(e,$,P)}else F=or._fromJSON(e,P);i=F,a=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:P,timedOut:F}=await g._probeAvailability();if(P)return g;F&&(o.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),h=l[0]||ur(Sd),d=null;a&&i&&(a!==h&&(d=i),h=a);let p=c.has(h)?i:null,E=l.filter(g=>g._shouldAllowMigration);return!h._shouldAllowMigration||!E.length&&!c.has(h)?new r(h,e,n,p):(c.has(h)||(h=E[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==h&&!o.has(g))try{await g._remove(s)}catch{}})),new r(h,e,n,p))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ny(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Z_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(sy(e))return"Blackberry";if(iy(e))return"Webos";if(ey(e))return"Safari";if((e.includes("chrome/")||ty(e))&&!e.includes("edge/"))return"Chrome";if(ry(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function Z_(r=Qe()){return/firefox\//i.test(r)}function ey(r=Qe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ty(r=Qe()){return/crios\//i.test(r)}function ny(r=Qe()){return/iemobile/i.test(r)}function ry(r=Qe()){return/android/i.test(r)}function sy(r=Qe()){return/blackberry/i.test(r)}function iy(r=Qe()){return/webos/i.test(r)}function Jd(r=Qe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function wA(r=Qe()){return Jd(r)&&!!window.navigator?.standalone}function DA(){return ZE()&&document.documentMode===10}function ay(r=Qe()){return Jd(r)||ry(r)||iy(r)||sy(r)||/windows phone/i.test(r)||ny(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oy(r,e=[]){let t;switch(r){case"Browser":t=A_(Qe());break;case"Worker":t=`${A_(Qe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Fr}/${n}`}/**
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
 */var Rd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function IA(r,e={}){return St(r,"GET","/v2/passwordPolicy",ht(r,e))}/**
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
 */var TA=6,Pd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??TA,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nd=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Yc(this),this.idTokenSubscription=new Yc(this),this.beforeStateQueue=new Rd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=K_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ur(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await No.create(this,e)}catch(n){So(`Failed to initialize persistence: ${n}`),this.persistenceManager=await No.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){So(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&le(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await zc(this,{idToken:e}),n=await or._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Zt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return le(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Wc(e)}catch(i){if($d(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=BA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Zt(this.app))return Promise.reject(Ps(this));let t=e?$e(e):null;return t&&le(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&le(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Zt(this.app)?Promise.reject(Ps(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Zt(this.app)?Promise.reject(Ps(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ur(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await IA(this),t=new Pd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ir("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await yA(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ur(e)||this._popupRedirectResolver;le(t,this,"argument-error"),this.redirectPersistenceManager=await No.create(this,[ur(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=xo(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&le(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(le(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=xo(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return le(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=oy(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Zt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&So(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Gs(r){return $e(r)}var Yc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=n_(t=>this.observer=t)}get next(){return le(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function bA(r){fl=r}function uy(r){return fl.loadJS(r)}function AA(){return fl.recaptchaEnterpriseScript}function vA(){return fl.gapiScript}function cy(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Od=class{constructor(){this.enterprise=new kd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},kd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var SA="recaptcha-enterprise",Oo="NO_RECAPTCHA",v_="onFirebaseAuthREInstanceReady",Vo=class r{constructor(e){this.type=SA,this.auth=Gs(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{W_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Jc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;I_(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Oo)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Od().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&I_(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=AA();c.length!==0&&(c+=o+`&onload=${v_}`),r.scriptInjectionDeferred=new Hi,window[v_]=()=>{r.scriptInjectionDeferred?.resolve()},uy(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Vo.scriptInjectionDeferred=null;async function Ao(r,e,t,n=!1,s=!1){let i=new Vo(r),a;if(s)a=Oo;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function ko(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Ao(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Ao(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Ao(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Ao(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Ao(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function RA(r){let e=Gs(r),t=await W_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Jc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Vo(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ly(r,e){let t=$i(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Dn(i,e??{}))return s;Tn(s,"already-initialized")}return t.initialize({options:e})}function PA(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(ur);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function hy(r,e,t){let n=Gs(r);le(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=By(e),{host:a,port:o}=NA(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){le(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),le(Dn(l,n.config.emulator)&&Dn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,Ss(a)?Oc(`${i}//${a}${c}`):s||OA()}function By(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function NA(r){let e=By(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:S_(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:S_(a)}}}function S_(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function OA(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ks=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ln("not implemented")}_getIdTokenResponse(e){return Ln("not implemented")}_linkToIdToken(e,t){return Ln("not implemented")}_getReauthenticationResolver(e){return Ln("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kA(r,e){return St(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xA(r,e){return Ms(r,"POST","/v1/accounts:signInWithPassword",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FA(r,e){return Ms(r,"POST","/v1/accounts:signInWithEmailLink",ht(r,e))}async function LA(r,e){return Ms(r,"POST","/v1/accounts:signInWithEmailLink",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mo=class r extends ks{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ko(e,t,"signInWithPassword",xA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return FA(e,{email:this._email,oobCode:this._password});default:Tn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ko(e,n,"signUpPassword",kA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return LA(e,{idToken:t,email:this._email,oobCode:this._password});default:Tn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ji(r,e){return Ms(r,"POST","/v1/accounts:signInWithIdp",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VA="http://localhost",xs=class r extends ks{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Tn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Ji(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Ji(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ji(e,t)}buildRequest(){let e={requestUri:VA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ji(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R_(r,e){return St(r,"POST","/v1/accounts:sendVerificationCode",ht(r,e))}async function MA(r,e){return Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",ht(r,e))}async function GA(r,e){let t=await Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",ht(r,e));if(t.temporaryProof)throw vo(r,"account-exists-with-different-credential",t);return t}var UA={USER_NOT_FOUND:"user-not-found"};async function HA(r,e){let t={...e,operation:"REAUTH"};return Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",ht(r,t),UA)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Go=class r extends ks{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return MA(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return GA(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return HA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jA(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function qA(r){let e=qi(Ki(r)).link,t=e?qi(Ki(e)).deep_link_id:null,n=qi(Ki(r)).deep_link_id;return(n?qi(Ki(n)).link:null)||n||t||e||r}var Xc=class r{constructor(e){let t=qi(Ki(e)),n=t.apiKey??null,s=t.oobCode??null,i=jA(t.mode??null);le(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=qA(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Mo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Xc.parseLink(t);return le(n,"argument-error"),Mo._fromEmailAndCode(e,n.code,n.tenantId)}};Wi.PROVIDER_ID="password";Wi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Wi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Fs=class extends Uo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ho=class r extends Fs{constructor(){super("facebook.com")}static credential(e){return xs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ho.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ho.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ls=class r extends Fs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return xs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Ls.GOOGLE_SIGN_IN_METHOD="google.com";Ls.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jo=class r extends Fs{constructor(){super("github.com")}static credential(e){return xs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};jo.GITHUB_SIGN_IN_METHOD="github.com";jo.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var qo=class r extends Fs{constructor(){super("twitter.com")}static credential(e,t){return xs._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};qo.TWITTER_SIGN_IN_METHOD="twitter.com";qo.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ko=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await or._fromIdTokenResponse(e,n,s),a=P_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=P_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function P_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var xd=class r extends qt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function dy(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?xd._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function KA(r,e,t=!1){let n=await Fo(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Ko._forOperation(r,"link",n)}/**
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
 */async function $A(r,e,t=!1){let{auth:n}=r;if(Zt(n.app))return Promise.reject(Ps(n));let s="reauthenticate";try{let i=await Fo(r,dy(n,s,e,r),t);le(i.idToken,n,"internal-error");let a=Kd(i.idToken);le(a,n,"internal-error");let{sub:o}=a;return le(r.uid===o,n,"user-mismatch"),Ko._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&Tn(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JA(r,e,t=!1){if(Zt(r.app))return Promise.reject(Ps(r));let n="signIn",s=await dy(r,n,e),i=await Ko._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function fy(r,e,t,n){return $e(r).onIdTokenChanged(e,t,n)}function py(r,e,t){return $e(r).beforeAuthStateChanged(e,t)}function zd(r,e,t,n){return $e(r).onAuthStateChanged(e,t,n)}function Wd(r){return $e(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function N_(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:start",ht(r,e))}function zA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:finalize",ht(r,e))}function WA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:start",ht(r,e))}function QA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:finalize",ht(r,e))}var Zc="__sak";/**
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
 */var el=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Zc,"1"),this.storage.removeItem(Zc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YA=1e3,XA=10,tl=class extends el{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ay(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);DA()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,XA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},YA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};tl.type="LOCAL";var gy=tl;/**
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
 */var ZA=1e3;function yd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function wd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Fd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=wd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:yd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=wd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=wd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(p=>p.name===n);h&&t(h.value),l.deleted.find(p=>p.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=yd(n),i=setInterval(()=>{let o=yd(n);o!==s&&(t(o),s=o)},ZA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Fd.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class extends el{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};nl.type="SESSION";var Qd=nl;/**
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
 */function ev(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var rl=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await ev(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};rl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yd(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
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
 */var Ld=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Yd("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let p=d;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(p.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vn(){return window}function tv(r){Vn().location.href=r}/**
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
 */function my(){return typeof Vn().WorkerGlobalScope<"u"&&typeof Vn().importScripts=="function"}async function nv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function rv(){return navigator?.serviceWorker?.controller||null}function sv(){return my()?self:null}/**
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
 */var Cy="firebaseLocalStorageDb",iv=1,Qi="firebaseLocalStorage",sl="fbase_key",O_="firebase:auth:idb",av=800,ov=3,k_=800,zo=2500,zi="DB_TIMEOUT",Vs=class{constructor(e){this.request=e}toPromise(e=zo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(zi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function pl(r,e){return r.transaction([Qi],e?"readwrite":"readonly").objectStore(Qi)}function uv(){let r=indexedDB.deleteDatabase(Cy);return new Vs(r).toPromise()}function Ey(){let r=indexedDB.open(Cy,iv);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(zi)))},zo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Qi,{keyPath:sl})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Qi))n=!0,e(i);else{i.close();try{await uv();let a=await Ey();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function cv(r,e,t,n=zo){let s=pl(r,!0).put({[sl]:e,value:t});return new Vs(s).toPromise(n)}async function lv(r,e){let t=pl(r,!1).get(e),n=await new Vs(t).toPromise();return n===void 0?null:n.value}function hv(r,e,t=zo){let n=pl(r,!0).delete(e);return new Vs(n).toPromise(t)}function Bv(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function x_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Dd(r,e,t,n=zo){let s=r.transaction([Qi],"readwrite"),i=s.objectStore(Qi);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(zi))}},n),p=g=>{c||(c=!0,clearTimeout(d),a(g))},E=g=>{c||(c=!0,clearTimeout(d),o(g))};try{s.addEventListener("complete",()=>{l&&p(h)}),s.addEventListener("error",()=>E(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>E(Bv(s)));let g=i.get(e);g.addEventListener("error",()=>E(g.error)),g.addEventListener("success",()=>{if(!c)try{let P=g.result,F=P?.value??null,{request:$,changed:ee}=t(i,P);if(!$){h={changed:!1,skipped:!0,existingValue:F},l=!0;return}h={changed:ee,skipped:!1,existingValue:F},$.addEventListener("error",()=>E($.error)),$.addEventListener("success",()=>{l=!0})}catch(P){try{s.abort()}catch{}E(P)}})}catch(g){E(g)}})}var il=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=Ey();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===zi||!t()||n++>ov)throw a}}}async initializeServiceWorkerMessaging(){return my()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=rl._getInstance(sv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await nv(),!this.activeServiceWorker)return;this.sender=new Ld(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||rv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await cv(e,Zc,"1",k_),await hv(e,Zc,k_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===zi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Dd(i,e,(a,o)=>({changed:x_(o,t),request:a.put({[sl]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>Dd(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:x_(c,t),request:o.put({[sl]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>lv(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===zi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>Dd(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=pl(i,!1).getAll();return new Vs(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&So(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(O_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(O_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},av)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};il.type="LOCAL";var _y=il;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F_(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:start",ht(r,e))}function dv(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:finalize",ht(r,e))}function fv(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:finalize",ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KN=cy("rcb"),$N=new Os(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pv(r,e,t){if(!r._getRecaptchaConfig())try{await RA(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){le(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await ko(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Oo){le(t?.type===Hc,l,"argument-error");let d=await Id(l,h,t);return N_(l,d)}return N_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{le(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;le(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await ko(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Oo){le(t?.type===Hc,h,"argument-error");let p=await Id(h,d,t);return F_(h,p)}return F_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await ko(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Oo){le(t?.type===Hc,c,"argument-error");let h=await Id(c,l,t);return R_(c,h)}return R_(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function Id(r,e,t){le(t.type===Hc,r,"argument-error");let n=await t.verify();le(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $o=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Gs(e)}verifyPhoneNumber(e,t){return pv(this.auth,e,$e(t))}static credential(e,t){return Go._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Go._fromTokenResponse(t,n):null}};$o.PROVIDER_ID="phone";$o.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function yy(r,e){return e?ur(e):(le(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */var Jo=class extends ks{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ji(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ji(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ji(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function gv(r){return JA(r.auth,new Jo(r),r.bypassAuthState)}function mv(r){let{auth:e,user:t}=r;return le(t,e,"internal-error"),$A(t,new Jo(r),r.bypassAuthState)}async function Cv(r){let{auth:e,user:t}=r;return le(t,e,"internal-error"),KA(t,new Jo(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var al=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return gv;case"linkViaPopup":case"linkViaRedirect":return Cv;case"reauthViaPopup":case"reauthViaRedirect":return mv;default:Tn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ev=new Os(2e3,1e4);async function Xd(r,e,t){if(Zt(r.app))return Promise.reject(Bn(r,"operation-not-supported-in-this-environment"));let n=Gs(r);cA(r,e,Uo);let s=yy(n,t);return new ol(n,"signInViaPopup",e,s).executeNotNull()}var ol=class r extends al{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return le(e,this.auth,"internal-error"),e}async onExecution(){Ns(this.filter.length===1,"Popup operations only handle one event");let e=Yd();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Bn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Bn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Bn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Ev.get())}};e()}};ol.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _v="pendingRedirect",jc=new Map,Vd=class extends al{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=jc.get(this.auth._key());if(!e){try{let n=await yv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}jc.set(this.auth._key(),e)}return this.bypassAuthState||jc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function yv(r,e){let t=Iv(e),n=Dv(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function wv(r,e){jc.set(r._key(),e)}function Dv(r){return ur(r._redirectPersistence)}function Iv(r){return Uc(_v,r.config.apiKey,r.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tv(r,e,t=!1){if(Zt(r.app))return Promise.reject(Ps(r));let n=Gs(r),s=yy(n,e),a=await new Vd(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bv=600*1e3,Md=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Av(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!wy(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Bn(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=bv&&this.cachedEventUids.clear(),this.cachedEventUids.has(L_(e))}saveEventToCache(e){this.cachedEventUids.add(L_(e)),this.lastProcessedEventTime=Date.now()}};function L_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function wy({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function Av(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return wy(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vv(r,e={}){return St(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Rv=/^https?/;async function Pv(r){if(r.config.emulator)return;let{authorizedDomains:e}=await vv(r);for(let t of e)try{if(Nv(t))return}catch{}Tn(r,"unauthorized-domain")}function Nv(r){let e=bd(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!Rv.test(t))return!1;if(Sv.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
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
 */var Ov=new Os(3e4,6e4);function V_(){let r=Vn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function kv(r){return new Promise((e,t)=>{function n(){V_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{V_(),t(Bn(r,"network-request-failed"))},timeout:Ov.get()})}if(Vn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Vn().gapi?.load)n();else{let s=cy("iframefcb");return Vn()[s]=()=>{gapi.load?n():t(Bn(r,"network-request-failed"))},uy(`${vA()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw qc=null,e})}var qc=null;function xv(r){return qc=qc||kv(r),qc}/**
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
 */var Fv=new Os(5e3,15e3),Lv="__/auth/iframe",Vv="emulator/auth/iframe",Mv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Gv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Uv(r){let e=r.config;le(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?qd(e,Vv):`https://${r.config.authDomain}/${Lv}`,n={apiKey:e.apiKey,appName:r.name,v:Fr},s=Gv.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${ji(n).slice(1)}`}async function Hv(r){let e=await xv(r),t=Vn().gapi;return le(t,r,"internal-error"),e.open({where:document.body,url:Uv(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Mv,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=Bn(r,"network-request-failed"),o=Vn().setTimeout(()=>{i(a)},Fv.get());function c(){Vn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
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
 */var jv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},qv=500,Kv=600,$v="_blank",Jv="http://localhost",ul=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function zv(r,e,t,n=qv,s=Kv){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...jv,width:n.toString(),height:s.toString(),top:i,left:a},l=Qe().toLowerCase();t&&(o=ty(l)?$v:t),Z_(l)&&(e=e||Jv,c.scrollbars="yes");let h=Object.entries(c).reduce((p,[E,g])=>`${p}${E}=${g},`,"");if(wA(l)&&o!=="_self")return Wv(e||"",o),new ul(null);let d=window.open(e||"",o,h);le(d,r,"popup-blocked");try{d.focus()}catch{}return new ul(d)}function Wv(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */var Qv="__/auth/handler",Yv="emulator/auth/handler",Xv=encodeURIComponent("fac");async function M_(r,e,t,n,s,i){le(r.config.authDomain,r,"auth-domain-config-required"),le(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Fr,eventId:s};if(e instanceof Uo){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",t_(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof Fs){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${Xv}=${encodeURIComponent(c)}`:"";return`${Zv(r)}?${ji(o).slice(1)}${l}`}function Zv({config:r}){return r.emulator?qd(r,Yv):`https://${r.authDomain}/${Qv}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Td="webStorageSupport",Gd=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Qd,this._completeRedirectFn=Tv,this._overrideRedirectResult=wv}async _openPopup(e,t,n,s){Ns(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await M_(e,t,n,bd(),s);return zv(e,i,Yd())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await M_(e,t,n,bd(),s);return tv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Ns(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await Hv(e),n=new Md(e);return t.register("authEvent",s=>(le(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Td,{type:Td},s=>{let i=s?.[0]?.[Td];i!==void 0&&t(!!i),Tn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Pv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return ay()||ey()||Jd()}},Dy=Gd,cl=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Ln("unexpected MultiFactorSessionType")}}},Ud=class r extends cl{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return zA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return dv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ll=class{constructor(){}static assertion(e){return Ud._fromCredential(e)}};ll.FACTOR_ID="phone";var hl=class{static assertionForEnrollment(e,t){return Bl._fromSecret(e,t)}static assertionForSignIn(e,t){return Bl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;le(typeof t.user?.auth<"u","internal-error");let n=await WA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return dl._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};hl.FACTOR_ID="totp";var Bl=class r extends cl{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return le(typeof this.secret<"u",e,"argument-error"),QA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){le(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return fv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},dl=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Mc(e)||Mc(t))&&(n=!0),n&&(Mc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Mc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Mc(r){return typeof r>"u"||r?.length===0}var G_="@firebase/auth",U_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hd=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){le(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eS(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function tS(r){xr(new hn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;le(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:oy(r)},l=new Nd(n,s,i,c);return PA(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),xr(new hn("auth-internal",e=>{let t=Gs(e.getProvider("auth").getImmediate());return(n=>new Hd(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),In(G_,U_,eS(r)),In(G_,U_,"esm2020")}/**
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
 */function nS(){return document.getElementsByTagName("head")?.[0]??document}function rS(r){return new Promise((e,t)=>{let n=document.createElement("script");try{w_(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=Bn("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",nS().appendChild(n)})}/**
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
 */var sS=300,iS=td("authIdTokenMaxAge")||sS,H_=null,aS=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>iS)return;let s=t?.token;H_!==s&&(H_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Zd(r=Ed()){let e=$i(r,"auth");if(e.isInitialized())return e.getImmediate();let t=ly(r,{popupRedirectResolver:Dy,persistence:[_y,gy,Qd]}),n=td("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=aS(i.toString());py(t,a,()=>a(t.currentUser)),fy(t,o=>a(o))}}let s=JE("auth");return s&&hy(t,`http://${s}`),t}bA({loadJS:rS,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});tS("Browser");var Iy=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ty={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var cr,ef;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,C){function I(){}I.prototype=C.prototype,T.F=C.prototype,T.prototype=new I,T.prototype.constructor=T,T.D=function(S,v,k){for(var D=Array(arguments.length-2),ct=2;ct<arguments.length;ct++)D[ct-2]=arguments[ct];return C.prototype[v].apply(S,D)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,C,I){I||(I=0);let S=Array(16);if(typeof C=="string")for(var v=0;v<16;++v)S[v]=C.charCodeAt(I++)|C.charCodeAt(I++)<<8|C.charCodeAt(I++)<<16|C.charCodeAt(I++)<<24;else for(v=0;v<16;++v)S[v]=C[I++]|C[I++]<<8|C[I++]<<16|C[I++]<<24;C=T.g[0],I=T.g[1],v=T.g[2];let k=T.g[3],D;D=C+(k^I&(v^k))+S[0]+3614090360&4294967295,C=I+(D<<7&4294967295|D>>>25),D=k+(v^C&(I^v))+S[1]+3905402710&4294967295,k=C+(D<<12&4294967295|D>>>20),D=v+(I^k&(C^I))+S[2]+606105819&4294967295,v=k+(D<<17&4294967295|D>>>15),D=I+(C^v&(k^C))+S[3]+3250441966&4294967295,I=v+(D<<22&4294967295|D>>>10),D=C+(k^I&(v^k))+S[4]+4118548399&4294967295,C=I+(D<<7&4294967295|D>>>25),D=k+(v^C&(I^v))+S[5]+1200080426&4294967295,k=C+(D<<12&4294967295|D>>>20),D=v+(I^k&(C^I))+S[6]+2821735955&4294967295,v=k+(D<<17&4294967295|D>>>15),D=I+(C^v&(k^C))+S[7]+4249261313&4294967295,I=v+(D<<22&4294967295|D>>>10),D=C+(k^I&(v^k))+S[8]+1770035416&4294967295,C=I+(D<<7&4294967295|D>>>25),D=k+(v^C&(I^v))+S[9]+2336552879&4294967295,k=C+(D<<12&4294967295|D>>>20),D=v+(I^k&(C^I))+S[10]+4294925233&4294967295,v=k+(D<<17&4294967295|D>>>15),D=I+(C^v&(k^C))+S[11]+2304563134&4294967295,I=v+(D<<22&4294967295|D>>>10),D=C+(k^I&(v^k))+S[12]+1804603682&4294967295,C=I+(D<<7&4294967295|D>>>25),D=k+(v^C&(I^v))+S[13]+4254626195&4294967295,k=C+(D<<12&4294967295|D>>>20),D=v+(I^k&(C^I))+S[14]+2792965006&4294967295,v=k+(D<<17&4294967295|D>>>15),D=I+(C^v&(k^C))+S[15]+1236535329&4294967295,I=v+(D<<22&4294967295|D>>>10),D=C+(v^k&(I^v))+S[1]+4129170786&4294967295,C=I+(D<<5&4294967295|D>>>27),D=k+(I^v&(C^I))+S[6]+3225465664&4294967295,k=C+(D<<9&4294967295|D>>>23),D=v+(C^I&(k^C))+S[11]+643717713&4294967295,v=k+(D<<14&4294967295|D>>>18),D=I+(k^C&(v^k))+S[0]+3921069994&4294967295,I=v+(D<<20&4294967295|D>>>12),D=C+(v^k&(I^v))+S[5]+3593408605&4294967295,C=I+(D<<5&4294967295|D>>>27),D=k+(I^v&(C^I))+S[10]+38016083&4294967295,k=C+(D<<9&4294967295|D>>>23),D=v+(C^I&(k^C))+S[15]+3634488961&4294967295,v=k+(D<<14&4294967295|D>>>18),D=I+(k^C&(v^k))+S[4]+3889429448&4294967295,I=v+(D<<20&4294967295|D>>>12),D=C+(v^k&(I^v))+S[9]+568446438&4294967295,C=I+(D<<5&4294967295|D>>>27),D=k+(I^v&(C^I))+S[14]+3275163606&4294967295,k=C+(D<<9&4294967295|D>>>23),D=v+(C^I&(k^C))+S[3]+4107603335&4294967295,v=k+(D<<14&4294967295|D>>>18),D=I+(k^C&(v^k))+S[8]+1163531501&4294967295,I=v+(D<<20&4294967295|D>>>12),D=C+(v^k&(I^v))+S[13]+2850285829&4294967295,C=I+(D<<5&4294967295|D>>>27),D=k+(I^v&(C^I))+S[2]+4243563512&4294967295,k=C+(D<<9&4294967295|D>>>23),D=v+(C^I&(k^C))+S[7]+1735328473&4294967295,v=k+(D<<14&4294967295|D>>>18),D=I+(k^C&(v^k))+S[12]+2368359562&4294967295,I=v+(D<<20&4294967295|D>>>12),D=C+(I^v^k)+S[5]+4294588738&4294967295,C=I+(D<<4&4294967295|D>>>28),D=k+(C^I^v)+S[8]+2272392833&4294967295,k=C+(D<<11&4294967295|D>>>21),D=v+(k^C^I)+S[11]+1839030562&4294967295,v=k+(D<<16&4294967295|D>>>16),D=I+(v^k^C)+S[14]+4259657740&4294967295,I=v+(D<<23&4294967295|D>>>9),D=C+(I^v^k)+S[1]+2763975236&4294967295,C=I+(D<<4&4294967295|D>>>28),D=k+(C^I^v)+S[4]+1272893353&4294967295,k=C+(D<<11&4294967295|D>>>21),D=v+(k^C^I)+S[7]+4139469664&4294967295,v=k+(D<<16&4294967295|D>>>16),D=I+(v^k^C)+S[10]+3200236656&4294967295,I=v+(D<<23&4294967295|D>>>9),D=C+(I^v^k)+S[13]+681279174&4294967295,C=I+(D<<4&4294967295|D>>>28),D=k+(C^I^v)+S[0]+3936430074&4294967295,k=C+(D<<11&4294967295|D>>>21),D=v+(k^C^I)+S[3]+3572445317&4294967295,v=k+(D<<16&4294967295|D>>>16),D=I+(v^k^C)+S[6]+76029189&4294967295,I=v+(D<<23&4294967295|D>>>9),D=C+(I^v^k)+S[9]+3654602809&4294967295,C=I+(D<<4&4294967295|D>>>28),D=k+(C^I^v)+S[12]+3873151461&4294967295,k=C+(D<<11&4294967295|D>>>21),D=v+(k^C^I)+S[15]+530742520&4294967295,v=k+(D<<16&4294967295|D>>>16),D=I+(v^k^C)+S[2]+3299628645&4294967295,I=v+(D<<23&4294967295|D>>>9),D=C+(v^(I|~k))+S[0]+4096336452&4294967295,C=I+(D<<6&4294967295|D>>>26),D=k+(I^(C|~v))+S[7]+1126891415&4294967295,k=C+(D<<10&4294967295|D>>>22),D=v+(C^(k|~I))+S[14]+2878612391&4294967295,v=k+(D<<15&4294967295|D>>>17),D=I+(k^(v|~C))+S[5]+4237533241&4294967295,I=v+(D<<21&4294967295|D>>>11),D=C+(v^(I|~k))+S[12]+1700485571&4294967295,C=I+(D<<6&4294967295|D>>>26),D=k+(I^(C|~v))+S[3]+2399980690&4294967295,k=C+(D<<10&4294967295|D>>>22),D=v+(C^(k|~I))+S[10]+4293915773&4294967295,v=k+(D<<15&4294967295|D>>>17),D=I+(k^(v|~C))+S[1]+2240044497&4294967295,I=v+(D<<21&4294967295|D>>>11),D=C+(v^(I|~k))+S[8]+1873313359&4294967295,C=I+(D<<6&4294967295|D>>>26),D=k+(I^(C|~v))+S[15]+4264355552&4294967295,k=C+(D<<10&4294967295|D>>>22),D=v+(C^(k|~I))+S[6]+2734768916&4294967295,v=k+(D<<15&4294967295|D>>>17),D=I+(k^(v|~C))+S[13]+1309151649&4294967295,I=v+(D<<21&4294967295|D>>>11),D=C+(v^(I|~k))+S[4]+4149444226&4294967295,C=I+(D<<6&4294967295|D>>>26),D=k+(I^(C|~v))+S[11]+3174756917&4294967295,k=C+(D<<10&4294967295|D>>>22),D=v+(C^(k|~I))+S[2]+718787259&4294967295,v=k+(D<<15&4294967295|D>>>17),D=I+(k^(v|~C))+S[9]+3951481745&4294967295,T.g[0]=T.g[0]+C&4294967295,T.g[1]=T.g[1]+(v+(D<<21&4294967295|D>>>11))&4294967295,T.g[2]=T.g[2]+v&4294967295,T.g[3]=T.g[3]+k&4294967295}n.prototype.v=function(T,C){C===void 0&&(C=T.length);let I=C-this.blockSize,S=this.C,v=this.h,k=0;for(;k<C;){if(v==0)for(;k<=I;)s(this,T,k),k+=this.blockSize;if(typeof T=="string"){for(;k<C;)if(S[v++]=T.charCodeAt(k++),v==this.blockSize){s(this,S),v=0;break}}else for(;k<C;)if(S[v++]=T[k++],v==this.blockSize){s(this,S),v=0;break}}this.h=v,this.o+=C},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var C=1;C<T.length-8;++C)T[C]=0;C=this.o*8;for(var I=T.length-8;I<T.length;++I)T[I]=C&255,C/=256;for(this.v(T),T=Array(16),C=0,I=0;I<4;++I)for(let S=0;S<32;S+=8)T[C++]=this.g[I]>>>S&255;return T};function i(T,C){var I=o;return Object.prototype.hasOwnProperty.call(I,T)?I[T]:I[T]=C(T)}function a(T,C){this.h=C;let I=[],S=!0;for(let v=T.length-1;v>=0;v--){let k=T[v]|0;S&&k==C||(I[v]=k,S=!1)}this.g=I}var o={};function c(T){return-128<=T&&T<128?i(T,function(C){return new a([C|0],C<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return F(l(-T));let C=[],I=1;for(let S=0;T>=I;S++)C[S]=T/I|0,I*=4294967296;return new a(C,0)}function h(T,C){if(T.length==0)throw Error("number format error: empty string");if(C=C||10,C<2||36<C)throw Error("radix out of range: "+C);if(T.charAt(0)=="-")return F(h(T.substring(1),C));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let I=l(Math.pow(C,8)),S=d;for(let k=0;k<T.length;k+=8){var v=Math.min(8,T.length-k);let D=parseInt(T.substring(k,k+v),C);v<8?(v=l(Math.pow(C,v)),S=S.j(v).add(l(D))):(S=S.j(I),S=S.add(l(D)))}return S}var d=c(0),p=c(1),E=c(16777216);r=a.prototype,r.m=function(){if(P(this))return-F(this).m();let T=0,C=1;for(let I=0;I<this.g.length;I++){let S=this.i(I);T+=(S>=0?S:4294967296+S)*C,C*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(g(this))return"0";if(P(this))return"-"+F(this).toString(T);let C=l(Math.pow(T,6));var I=this;let S="";for(;;){let v=ie(I,C).g;I=$(I,v.j(C));let k=((I.g.length>0?I.g[0]:I.h)>>>0).toString(T);if(I=v,g(I))return k+S;for(;k.length<6;)k="0"+k;S=k+S}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function g(T){if(T.h!=0)return!1;for(let C=0;C<T.g.length;C++)if(T.g[C]!=0)return!1;return!0}function P(T){return T.h==-1}r.l=function(T){return T=$(this,T),P(T)?-1:g(T)?0:1};function F(T){let C=T.g.length,I=[];for(let S=0;S<C;S++)I[S]=~T.g[S];return new a(I,~T.h).add(p)}r.abs=function(){return P(this)?F(this):this},r.add=function(T){let C=Math.max(this.g.length,T.g.length),I=[],S=0;for(let v=0;v<=C;v++){let k=S+(this.i(v)&65535)+(T.i(v)&65535),D=(k>>>16)+(this.i(v)>>>16)+(T.i(v)>>>16);S=D>>>16,k&=65535,D&=65535,I[v]=D<<16|k}return new a(I,I[I.length-1]&-2147483648?-1:0)};function $(T,C){return T.add(F(C))}r.j=function(T){if(g(this)||g(T))return d;if(P(this))return P(T)?F(this).j(F(T)):F(F(this).j(T));if(P(T))return F(this.j(F(T)));if(this.l(E)<0&&T.l(E)<0)return l(this.m()*T.m());let C=this.g.length+T.g.length,I=[];for(var S=0;S<2*C;S++)I[S]=0;for(S=0;S<this.g.length;S++)for(let v=0;v<T.g.length;v++){let k=this.i(S)>>>16,D=this.i(S)&65535,ct=T.i(v)>>>16,Yt=T.i(v)&65535;I[2*S+2*v]+=D*Yt,ee(I,2*S+2*v),I[2*S+2*v+1]+=k*Yt,ee(I,2*S+2*v+1),I[2*S+2*v+1]+=D*ct,ee(I,2*S+2*v+1),I[2*S+2*v+2]+=k*ct,ee(I,2*S+2*v+2)}for(T=0;T<C;T++)I[T]=I[2*T+1]<<16|I[2*T];for(T=C;T<2*C;T++)I[T]=0;return new a(I,0)};function ee(T,C){for(;(T[C]&65535)!=T[C];)T[C+1]+=T[C]>>>16,T[C]&=65535,C++}function Q(T,C){this.g=T,this.h=C}function ie(T,C){if(g(C))throw Error("division by zero");if(g(T))return new Q(d,d);if(P(T))return C=ie(F(T),C),new Q(F(C.g),F(C.h));if(P(C))return C=ie(T,F(C)),new Q(F(C.g),C.h);if(T.g.length>30){if(P(T)||P(C))throw Error("slowDivide_ only works with positive integers.");for(var I=p,S=C;S.l(T)<=0;)I=_e(I),S=_e(S);var v=he(I,1),k=he(S,1);for(S=he(S,2),I=he(I,2);!g(S);){var D=k.add(S);D.l(T)<=0&&(v=v.add(I),k=D),S=he(S,1),I=he(I,1)}return C=$(T,v.j(C)),new Q(v,C)}for(v=d;T.l(C)>=0;){for(I=Math.max(1,Math.floor(T.m()/C.m())),S=Math.ceil(Math.log(I)/Math.LN2),S=S<=48?1:Math.pow(2,S-48),k=l(I),D=k.j(C);P(D)||D.l(T)>0;)I-=S,k=l(I),D=k.j(C);g(k)&&(k=p),v=v.add(k),T=$(T,D)}return new Q(v,T)}r.B=function(T){return ie(this,T).h},r.and=function(T){let C=Math.max(this.g.length,T.g.length),I=[];for(let S=0;S<C;S++)I[S]=this.i(S)&T.i(S);return new a(I,this.h&T.h)},r.or=function(T){let C=Math.max(this.g.length,T.g.length),I=[];for(let S=0;S<C;S++)I[S]=this.i(S)|T.i(S);return new a(I,this.h|T.h)},r.xor=function(T){let C=Math.max(this.g.length,T.g.length),I=[];for(let S=0;S<C;S++)I[S]=this.i(S)^T.i(S);return new a(I,this.h^T.h)};function _e(T){let C=T.g.length+1,I=[];for(let S=0;S<C;S++)I[S]=T.i(S)<<1|T.i(S-1)>>>31;return new a(I,T.h)}function he(T,C){let I=C>>5;C%=32;let S=T.g.length-I,v=[];for(let k=0;k<S;k++)v[k]=C>0?T.i(k+I)>>>C|T.i(k+I+1)<<32-C:T.i(k+I);return new a(v,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,ef=Ty.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,cr=Ty.Integer=a}).apply(typeof Iy<"u"?Iy:typeof self<"u"?self:typeof window<"u"?window:{});function Bt(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var gl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},lr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var tf,oS,Yi,nf,Wo,ml,rf,sf,af;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof gl=="object"&&gl];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var m=0;m<u.length-1;m++){var O=u[m];if(!(O in f))break e;f=f[O]}u=u[u.length-1],m=f[u],B=B(m),B!=m&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],m;for(m in B)Object.prototype.hasOwnProperty.call(B,m)&&f.push([m,B[m]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var m=f.slice();return m.push.apply(m,arguments),u.apply(this,m)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(m,O,G){for(var ne=Array(arguments.length-2),we=2;we<arguments.length;we++)ne[we-2]=arguments[we];return B.prototype[O].apply(m,ne)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function E(u){let B=u.length;if(B>0){let f=Array(B);for(let m=0;m<B;m++)f[m]=u[m];return f}return[]}function g(u,B){for(let m=1;m<arguments.length;m++){let O=arguments[m];var f=typeof O;if(f=f!="object"?f:O?Array.isArray(O)?"array":f:"null",f=="array"||f=="object"&&typeof O.length=="number"){f=u.length||0;let G=O.length||0;u.length=f+G;for(let ne=0;ne<G;ne++)u[f+ne]=O[ne]}else u.push(O)}}class P{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function F(u){a.setTimeout(()=>{throw u},0)}function $(){var u=T;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class ee{constructor(){this.h=this.g=null}add(B,f){let m=Q.get();m.set(B,f),this.h?this.h.next=m:this.g=m,this.h=m}}var Q=new P(()=>new ie,u=>u.reset());class ie{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let _e,he=!1,T=new ee,C=()=>{let u=Promise.resolve(void 0);_e=()=>{u.then(I)}};function I(){for(var u;u=$();){try{u.h.call(u.g)}catch(f){F(f)}var B=Q;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}he=!1}function S(){this.u=this.u,this.C=this.C}S.prototype.u=!1,S.prototype.dispose=function(){this.u||(this.u=!0,this.N())},S.prototype[Symbol.dispose]=function(){this.dispose()},S.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function v(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}v.prototype.h=function(){this.defaultPrevented=!0};var k=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function D(u){return/^[\s\xa0]*$/.test(u)}function ct(u,B){v.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(ct,v),ct.prototype.init=function(u,B){let f=this.type=u.type,m=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&ct.Z.h.call(this)},ct.prototype.h=function(){ct.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Yt="closure_listenable_"+(Math.random()*1e6|0),ys=0;function pc(u,B,f,m,O){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!m,this.ha=O,this.key=++ys,this.da=this.fa=!1}function nr(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function vt(u,B,f){for(let m in u)B.call(f,u[m],m,u)}function rr(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function Pn(u){let B={};for(let f in u)B[f]=u[f];return B}let gc="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function uo(u,B){let f,m;for(let O=1;O<arguments.length;O++){m=arguments[O];for(f in m)u[f]=m[f];for(let G=0;G<gc.length;G++)f=gc[G],Object.prototype.hasOwnProperty.call(m,f)&&(u[f]=m[f])}}function ws(u){this.src=u,this.g={},this.h=0}ws.prototype.add=function(u,B,f,m,O){let G=u.toString();u=this.g[G],u||(u=this.g[G]=[],this.h++);let ne=Nn(u,B,m,O);return ne>-1?(B=u[ne],f||(B.fa=!1)):(B=new pc(B,this.src,G,!!m,O),B.fa=f,u.push(B)),B};function Ar(u,B){let f=B.type;if(f in u.g){var m=u.g[f],O=Array.prototype.indexOf.call(m,B,void 0),G;(G=O>=0)&&Array.prototype.splice.call(m,O,1),G&&(nr(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function Nn(u,B,f,m){for(let O=0;O<u.length;++O){let G=u[O];if(!G.da&&G.listener==B&&G.capture==!!f&&G.ha==m)return O}return-1}var Lt="closure_lm_"+(Math.random()*1e6|0),Pe={};function mc(u,B,f,m,O){if(Array.isArray(B)){for(let G=0;G<B.length;G++)mc(u,B[G],f,m,O);return null}return f=L(f),u&&u[Yt]?u.J(B,f,o(m)?!!m.capture:!1,O):sr(u,B,f,!1,m,O)}function sr(u,B,f,m,O,G){if(!B)throw Error("Invalid event type");let ne=o(O)?!!O.capture:!!O,we=Li(u);if(we||(u[Lt]=we=new ws(u)),f=we.add(B,f,m,ne,G),f.proxy)return f;if(m=ke(),f.proxy=m,m.src=u,m.listener=f,u.addEventListener)k||(O=ne),O===void 0&&(O=!1),u.addEventListener(B.toString(),m,O);else if(u.attachEvent)u.attachEvent(Fi(B.toString()),m);else if(u.addListener&&u.removeListener)u.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return f}function ke(){function u(f){return B.call(u.src,u.listener,f)}let B=NB;return u}function co(u,B,f,m,O){if(Array.isArray(B))for(var G=0;G<B.length;G++)co(u,B[G],f,m,O);else m=o(m)?!!m.capture:!!m,f=L(f),u&&u[Yt]?(u=u.i,G=String(B).toString(),G in u.g&&(B=u.g[G],f=Nn(B,f,m,O),f>-1&&(nr(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[G],u.h--)))):u&&(u=Li(u))&&(B=u.g[B.toString()],u=-1,B&&(u=Nn(B,f,m,O)),(f=u>-1?B[u]:null)&&Ds(f))}function Ds(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[Yt])Ar(B.i,u);else{var f=u.type,m=u.proxy;B.removeEventListener?B.removeEventListener(f,m,u.capture):B.detachEvent?B.detachEvent(Fi(f),m):B.addListener&&B.removeListener&&B.removeListener(m),(f=Li(B))?(Ar(f,u),f.h==0&&(f.src=null,B[Lt]=null)):nr(u)}}}function Fi(u){return u in Pe?Pe[u]:Pe[u]="on"+u}function NB(u,B){if(u.da)u=!0;else{B=new ct(B,this);let f=u.listener,m=u.ha||u.src;u.fa&&Ds(u),u=f.call(m,B)}return u}function Li(u){return u=u[Lt],u instanceof ws?u:null}var b="__closure_events_fn_"+(Math.random()*1e9>>>0);function L(u){return typeof u=="function"?u:(u[b]||(u[b]=function(B){return u.handleEvent(B)}),u[b])}function N(){S.call(this),this.i=new ws(this),this.M=this,this.G=null}d(N,S),N.prototype[Yt]=!0,N.prototype.removeEventListener=function(u,B,f,m){co(this,u,B,f,m)};function w(u,B){var f,m=u.G;if(m)for(f=[];m;m=m.G)f.push(m);if(u=u.M,m=B.type||B,typeof B=="string")B=new v(B,u);else if(B instanceof v)B.target=B.target||u;else{var O=B;B=new v(m,u),uo(B,O)}O=!0;let G,ne;if(f)for(ne=f.length-1;ne>=0;ne--)G=B.g=f[ne],O=j(G,m,!0,B)&&O;if(G=B.g=u,O=j(G,m,!0,B)&&O,O=j(G,m,!1,B)&&O,f)for(ne=0;ne<f.length;ne++)G=B.g=f[ne],O=j(G,m,!1,B)&&O}N.prototype.N=function(){if(N.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let m=0;m<f.length;m++)nr(f[m]);delete u.g[B],u.h--}}this.G=null},N.prototype.J=function(u,B,f,m){return this.i.add(String(u),B,!1,f,m)},N.prototype.K=function(u,B,f,m){return this.i.add(String(u),B,!0,f,m)};function j(u,B,f,m){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let O=!0;for(let G=0;G<B.length;++G){let ne=B[G];if(ne&&!ne.da&&ne.capture==f){let we=ne.listener,it=ne.ha||ne.src;ne.fa&&Ar(u.i,ne),O=we.call(it,m)!==!1&&O}}return O&&!m.defaultPrevented}function V(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function Y(u){u.g=V(()=>{u.g=null,u.i&&(u.i=!1,Y(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class Be extends S{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:Y(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function pe(u){S.call(this),this.h=u,this.g={}}d(pe,S);var Ce=[];function Dt(u){vt(u.g,function(B,f){this.g.hasOwnProperty(f)&&Ds(B)},u),u.g={}}pe.prototype.N=function(){pe.Z.N.call(this),Dt(this)},pe.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ln=a.JSON.stringify,Ne=a.JSON.parse,Ke=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function Vi(){}function XC(){}var lo={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function OB(){v.call(this,"d")}d(OB,v);function kB(){v.call(this,"c")}d(kB,v);var Is={},ZC=null;function Cc(){return ZC=ZC||new N}Is.Ia="serverreachability";function eE(u){v.call(this,Is.Ia,u)}d(eE,v);function ho(u){let B=Cc();w(B,new eE(B))}Is.STAT_EVENT="statevent";function tE(u,B){v.call(this,Is.STAT_EVENT,u),this.stat=B}d(tE,v);function Vt(u){let B=Cc();w(B,new tE(B,u))}Is.Ja="timingevent";function nE(u,B){v.call(this,Is.Ja,u),this.size=B}d(nE,v);function Bo(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function fo(){this.g=!0}fo.prototype.ua=function(){this.g=!1};function Db(u,B,f,m,O,G){u.info(function(){if(u.g)if(G){var ne="",we=G.split("&");for(let Me=0;Me<we.length;Me++){var it=we[Me].split("=");if(it.length>1){let lt=it[0];it=it[1];let kn=lt.split("_");ne=kn.length>=2&&kn[1]=="type"?ne+(lt+"="+it+"&"):ne+(lt+"=redacted&")}}}else ne=null;else ne=G;return"XMLHTTP REQ ("+m+") [attempt "+O+"]: "+B+`
`+f+`
`+ne})}function Ib(u,B,f,m,O,G,ne){u.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+O+"]: "+B+`
`+f+`
`+G+" "+ne})}function Mi(u,B,f,m){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+bb(u,f)+(m?" "+m:"")})}function Tb(u,B){u.info(function(){return"TIMEOUT: "+B})}fo.prototype.info=function(){};function bb(u,B){if(!u.g)return B;if(!B)return null;try{let G=JSON.parse(B);if(G){for(u=0;u<G.length;u++)if(Array.isArray(G[u])){var f=G[u];if(!(f.length<2)){var m=f[1];if(Array.isArray(m)&&!(m.length<1)){var O=m[0];if(O!="noop"&&O!="stop"&&O!="close")for(let ne=1;ne<m.length;ne++)m[ne]=""}}}}return ln(G)}catch{return B}}var Ec={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},rE={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},sE;function xB(){}d(xB,Vi),xB.prototype.g=function(){return new XMLHttpRequest},sE=new xB;function po(u){return encodeURIComponent(String(u))}function Ab(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function vr(u,B,f,m){this.j=u,this.i=B,this.l=f,this.S=m||1,this.V=new pe(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new iE}function iE(){this.i=null,this.g="",this.h=!1}var aE={},FB={};function LB(u,B,f){u.M=1,u.A=yc(On(B)),u.u=f,u.R=!0,oE(u,null)}function oE(u,B){u.F=Date.now(),_c(u),u.B=On(u.A);var f=u.B,m=u.S;Array.isArray(m)||(m=[String(m)]),_E(f.i,"t",m),u.C=0,f=u.j.L,u.h=new iE,u.g=VE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new Be(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,m=u.ba;var O="readystatechange";Array.isArray(O)||(O&&(Ce[0]=O.toString()),O=Ce);for(let G=0;G<O.length;G++){let ne=mc(f,O[G],m||B.handleEvent,!1,B.h||B);if(!ne)break;B.g[ne.key]=ne}B=u.J?Pn(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),ho(),Db(u.i,u.v,u.B,u.l,u.S,u.u)}vr.prototype.ba=function(u){u=u.target;let B=this.O;B&&Pr(u)==3?B.j():this.Y(u)},vr.prototype.Y=function(u){try{if(u==this.g)e:{let we=Pr(this.g),it=this.g.ya(),Me=this.g.ca();if(!(we<3)&&(we!=3||this.g&&(this.h.h||this.g.la()||AE(this.g)))){this.K||we!=4||it==7||(it==8||Me<=0?ho(3):ho(2)),VB(this);var B=this.g.ca();this.X=B;var f=vb(this);if(this.o=B==200,Ib(this.i,this.v,this.B,this.l,this.S,we,B),this.o){if(this.U&&!this.L){t:{if(this.g){var m,O=this.g;if((m=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!D(m)){var G=m;break t}}G=null}if(u=G)Mi(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,MB(this,u);else{this.o=!1,this.m=3,Vt(12),Ts(this),go(this);break e}}if(this.R){u=!0;let lt;for(;!this.K&&this.C<f.length;)if(lt=Sb(this,f),lt==FB){we==4&&(this.m=4,Vt(14),u=!1),Mi(this.i,this.l,null,"[Incomplete Response]");break}else if(lt==aE){this.m=4,Vt(15),Mi(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else Mi(this.i,this.l,lt,null),MB(this,lt);if(uE(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),we!=4||f.length!=0||this.h.h||(this.m=1,Vt(16),u=!1),this.o=this.o&&u,!u)Mi(this.i,this.l,f,"[Invalid Chunked Response]"),Ts(this),go(this);else if(f.length>0&&!this.W){this.W=!0;var ne=this.j;ne.g==this&&ne.aa&&!ne.P&&(ne.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),$B(ne),ne.P=!0,Vt(11))}}else Mi(this.i,this.l,f,null),MB(this,f);we==4&&Ts(this),this.o&&!this.K&&(we==4?kE(this.j,this):(this.o=!1,_c(this)))}else jb(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,Vt(12)):(this.m=0,Vt(13)),Ts(this),go(this)}}}catch{}};function vb(u){if(!uE(u))return u.g.la();let B=AE(u.g);if(B==="")return"";let f="",m=B.length,O=Pr(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Ts(u),go(u),"";u.h.i=new a.TextDecoder}for(let G=0;G<m;G++)u.h.h=!0,f+=u.h.i.decode(B[G],{stream:!(O&&G==m-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function uE(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function Sb(u,B){var f=u.C,m=B.indexOf(`
`,f);return m==-1?FB:(f=Number(B.substring(f,m)),isNaN(f)?aE:(m+=1,m+f>B.length?FB:(B=B.slice(m,m+f),u.C=m+f,B)))}vr.prototype.cancel=function(){this.K=!0,Ts(this)};function _c(u){u.T=Date.now()+u.H,cE(u,u.H)}function cE(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Bo(l(u.aa,u),B)}function VB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}vr.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(Tb(this.i,this.B),this.M!=2&&(ho(),Vt(17)),Ts(this),this.m=2,go(this)):cE(this,this.T-u)};function go(u){u.j.I==0||u.K||kE(u.j,u)}function Ts(u){VB(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,Dt(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function MB(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||GB(f.h,u))){if(!u.L&&GB(f.h,u)&&f.I==3){try{var m=f.Ba.g.parse(B)}catch{m=null}if(Array.isArray(m)&&m.length==3){var O=m;if(O[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Ac(f),Tc(f);else break e;KB(f),Vt(18)}}else f.xa=O[1],0<f.xa-f.K&&O[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Bo(l(f.Va,f),6e3));BE(f.h)<=1&&f.ta&&(f.ta=void 0)}else As(f,11)}else if((u.L||f.g==u)&&Ac(f),!D(B))for(O=f.Ba.g.parse(B),B=0;B<O.length;B++){let Me=O[B],lt=Me[0];if(!(lt<=f.K))if(f.K=lt,Me=Me[1],f.I==2)if(Me[0]=="c"){f.M=Me[1],f.ba=Me[2];let kn=Me[3];kn!=null&&(f.ka=kn,f.j.info("VER="+f.ka));let vs=Me[4];vs!=null&&(f.za=vs,f.j.info("SVER="+f.za));let Nr=Me[5];Nr!=null&&typeof Nr=="number"&&Nr>0&&(m=1.5*Nr,f.O=m,f.j.info("backChannelRequestTimeoutMs_="+m)),m=f;let Or=u.g;if(Or){let Sc=Or.g?Or.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Sc){var G=m.h;G.g||Sc.indexOf("spdy")==-1&&Sc.indexOf("quic")==-1&&Sc.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(UB(G,G.h),G.h=null))}if(m.G){let JB=Or.g?Or.g.getResponseHeader("X-HTTP-Session-Id"):null;JB&&(m.wa=JB,je(m.J,m.G,JB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),m=f;var ne=u;if(m.na=LE(m,m.L?m.ba:null,m.W),ne.L){dE(m.h,ne);var we=ne,it=m.O;it&&(we.H=it),we.D&&(VB(we),_c(we)),m.g=ne}else NE(m);f.i.length>0&&bc(f)}else Me[0]!="stop"&&Me[0]!="close"||As(f,7);else f.I==3&&(Me[0]=="stop"||Me[0]=="close"?Me[0]=="stop"?As(f,7):qB(f):Me[0]!="noop"&&f.l&&f.l.qa(Me),f.A=0)}}ho(4)}catch{}}var Rb=class{constructor(u,B){this.g=u,this.map=B}};function lE(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function hE(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function BE(u){return u.h?1:u.g?u.g.size:0}function GB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function UB(u,B){u.g?u.g.add(B):u.h=B}function dE(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}lE.prototype.cancel=function(){if(this.i=fE(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function fE(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return E(u.i)}var pE=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Pb(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let m=u[f].indexOf("="),O,G=null;m>=0?(O=u[f].substring(0,m),G=u[f].substring(m+1)):O=u[f],B(O,G?decodeURIComponent(G.replace(/\+/g," ")):"")}}}function Sr(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof Sr?(this.l=u.l,mo(this,u.j),this.o=u.o,this.g=u.g,Co(this,u.u),this.h=u.h,HB(this,yE(u.i)),this.m=u.m):u&&(B=String(u).match(pE))?(this.l=!1,mo(this,B[1]||"",!0),this.o=Eo(B[2]||""),this.g=Eo(B[3]||"",!0),Co(this,B[4]),this.h=Eo(B[5]||"",!0),HB(this,B[6]||"",!0),this.m=Eo(B[7]||"")):(this.l=!1,this.i=new yo(null,this.l))}Sr.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(_o(B,gE,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(_o(B,gE,!0),"@"),u.push(po(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(_o(f,f.charAt(0)=="/"?kb:Ob,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",_o(f,Fb)),u.join("")},Sr.prototype.resolve=function(u){let B=On(this),f=!!u.j;f?mo(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var m=u.h;if(f)Co(B,u.u);else if(f=!!u.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var O=B.h.lastIndexOf("/");O!=-1&&(m=B.h.slice(0,O+1)+m)}if(O=m,O==".."||O==".")m="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){m=O.lastIndexOf("/",0)==0,O=O.split("/");let G=[];for(let ne=0;ne<O.length;){let we=O[ne++];we=="."?m&&ne==O.length&&G.push(""):we==".."?((G.length>1||G.length==1&&G[0]!="")&&G.pop(),m&&ne==O.length&&G.push("")):(G.push(we),m=!0)}m=G.join("/")}else m=O}return f?B.h=m:f=u.i.toString()!=="",f?HB(B,yE(u.i)):f=!!u.m,f&&(B.m=u.m),B};function On(u){return new Sr(u)}function mo(u,B,f){u.j=f?Eo(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function Co(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function HB(u,B,f){B instanceof yo?(u.i=B,Lb(u.i,u.l)):(f||(B=_o(B,xb)),u.i=new yo(B,u.l))}function je(u,B,f){u.i.set(B,f)}function yc(u){return je(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Eo(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function _o(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,Nb),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function Nb(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var gE=/[#\/\?@]/g,Ob=/[#\?:]/g,kb=/[#\?]/g,xb=/[#\?@]/g,Fb=/#/g;function yo(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function bs(u){u.g||(u.g=new Map,u.h=0,u.i&&Pb(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=yo.prototype,r.add=function(u,B){bs(this),this.i=null,u=Gi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function mE(u,B){bs(u),B=Gi(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function CE(u,B){return bs(u),B=Gi(u,B),u.g.has(B)}r.forEach=function(u,B){bs(this),this.g.forEach(function(f,m){f.forEach(function(O){u.call(B,O,m,this)},this)},this)};function EE(u,B){bs(u);let f=[];if(typeof B=="string")CE(u,B)&&(f=f.concat(u.g.get(Gi(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return bs(this),this.i=null,u=Gi(this,u),CE(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=EE(this,u),u.length>0?String(u[0]):B):B};function _E(u,B,f){mE(u,B),f.length>0&&(u.i=null,u.g.set(Gi(u,B),E(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let m=0;m<B.length;m++){var f=B[m];let O=po(f);f=EE(this,f);for(let G=0;G<f.length;G++){let ne=O;f[G]!==""&&(ne+="="+po(f[G])),u.push(ne)}}return this.i=u.join("&")};function yE(u){let B=new yo;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Gi(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function Lb(u,B){B&&!u.j&&(bs(u),u.i=null,u.g.forEach(function(f,m){let O=m.toLowerCase();m!=O&&(mE(this,m),_E(this,O,f))},u)),u.j=B}function Vb(u,B){let f=new fo;if(a.Image){let m=new Image;m.onload=h(Rr,f,"TestLoadImage: loaded",!0,B,m),m.onerror=h(Rr,f,"TestLoadImage: error",!1,B,m),m.onabort=h(Rr,f,"TestLoadImage: abort",!1,B,m),m.ontimeout=h(Rr,f,"TestLoadImage: timeout",!1,B,m),a.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=u}else B(!1)}function Mb(u,B){let f=new fo,m=new AbortController,O=setTimeout(()=>{m.abort(),Rr(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:m.signal}).then(G=>{clearTimeout(O),G.ok?Rr(f,"TestPingServer: ok",!0,B):Rr(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(O),Rr(f,"TestPingServer: error",!1,B)})}function Rr(u,B,f,m,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),m(f)}catch{}}function Gb(){this.g=new Ke}function wc(u){this.i=u.Sb||null,this.h=u.ab||!1}d(wc,Vi),wc.prototype.g=function(){return new Dc(this.i,this.h)};function Dc(u,B){N.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(Dc,N),r=Dc.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,Do(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,wo(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Do(this)),this.g&&(this.readyState=3,Do(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;wE(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function wE(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?wo(this):Do(this),this.readyState==3&&wE(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,wo(this))},r.Na=function(u){this.g&&(this.response=u,wo(this))},r.ga=function(){this.g&&wo(this)};function wo(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Do(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function Do(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Dc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function DE(u){let B="";return vt(u,function(f,m){B+=m,B+=":",B+=f,B+=`\r
`}),B}function jB(u,B,f){e:{for(m in f){var m=!1;break e}m=!0}m||(f=DE(f),typeof u=="string"?f!=null&&po(f):je(u,B,f))}function Je(u){N.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Je,N);var Ub=/^https?$/i,Hb=["POST","PUT"];r=Je.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():sE.g(),this.g.onreadystatechange=p(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(G){IE(this,G);return}if(u=f||"",f=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var O in m)f.set(O,m[O]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let G of m.keys())f.set(G,m.get(G));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(f.keys()).find(G=>G.toLowerCase()=="content-type"),O=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(Hb,B,void 0)>=0)||m||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[G,ne]of f)this.g.setRequestHeader(G,ne);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(G){IE(this,G)}};function IE(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,TE(u),Ic(u)}function TE(u){u.A||(u.A=!0,w(u,"complete"),w(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,w(this,"complete"),w(this,"abort"),Ic(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ic(this,!0)),Je.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?bE(this):this.Xa())},r.Xa=function(){bE(this)};function bE(u){if(u.h&&typeof i<"u"){if(u.v&&Pr(u)==4)setTimeout(u.Ca.bind(u),0);else if(w(u,"readystatechange"),Pr(u)==4){u.h=!1;try{let G=u.ca();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var m;if(m=G===0){let ne=String(u.D).match(pE)[1]||null;!ne&&a.self&&a.self.location&&(ne=a.self.location.protocol.slice(0,-1)),m=!Ub.test(ne?ne.toLowerCase():"")}f=m}if(f)w(u,"complete"),w(u,"success");else{u.o=6;try{var O=Pr(u)>2?u.g.statusText:""}catch{O=""}u.l=O+" ["+u.ca()+"]",TE(u)}}finally{Ic(u)}}}}function Ic(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||w(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function Pr(u){return u.g?u.g.readyState:0}r.ca=function(){try{return Pr(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),Ne(B)}};function AE(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function jb(u){let B={};u=(u.g&&Pr(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<u.length;m++){if(D(u[m]))continue;var f=Ab(u[m]);let O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let G=B[O]||[];B[O]=G,G.push(f)}rr(B,function(m){return m.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Io(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function vE(u){this.za=0,this.i=[],this.j=new fo,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Io("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Io("baseRetryDelayMs",5e3,u),this.Za=Io("retryDelaySeedMs",1e4,u),this.Ta=Io("forwardChannelMaxRetries",2,u),this.va=Io("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new lE(u&&u.concurrentRequestLimit),this.Ba=new Gb,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=vE.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,m){Vt(0),this.W=u,this.H=B||{},f&&m!==void 0&&(this.H.OSID=f,this.H.OAID=m),this.F=this.X,this.J=LE(this,null,this.W),bc(this)};function qB(u){if(SE(u),u.I==3){var B=u.V++,f=On(u.J);if(je(f,"SID",u.M),je(f,"RID",B),je(f,"TYPE","terminate"),To(u,f),B=new vr(u,u.j,B),B.M=2,B.A=yc(On(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=VE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),_c(B)}FE(u)}function Tc(u){u.g&&($B(u),u.g.cancel(),u.g=null)}function SE(u){Tc(u),u.v&&(a.clearTimeout(u.v),u.v=null),Ac(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function bc(u){if(!hE(u.h)&&!u.m){u.m=!0;var B=u.Ea;_e||C(),he||(_e(),he=!0),T.add(B,u),u.D=0}}function qb(u,B){return BE(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Bo(l(u.Ea,u,B),xE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let O=new vr(this,this.j,u),G=this.o;if(this.U&&(G?(G=Pn(G),uo(G,this.U)):G=this.U),this.u!==null||this.R||(O.J=G,G=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var m=this.i[f];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(B+=m,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=PE(this,O,B),f=On(this.J),je(f,"RID",u),je(f,"CVER",22),this.G&&je(f,"X-HTTP-Session-Id",this.G),To(this,f),G&&(this.R?B="headers="+po(DE(G))+"&"+B:this.u&&jB(f,this.u,G)),UB(this.h,O),this.Ra&&je(f,"TYPE","init"),this.S?(je(f,"$req",B),je(f,"SID","null"),O.U=!0,LB(O,f,null)):LB(O,f,B),this.I=2}}else this.I==3&&(u?RE(this,u):this.i.length==0||hE(this.h)||RE(this))};function RE(u,B){var f;B?f=B.l:f=u.V++;let m=On(u.J);je(m,"SID",u.M),je(m,"RID",f),je(m,"AID",u.K),To(u,m),u.u&&u.o&&jB(m,u.u,u.o),f=new vr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=PE(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),UB(u.h,f),LB(f,m,B)}function To(u,B){u.H&&vt(u.H,function(f,m){je(B,m,f)}),u.l&&vt({},function(f,m){je(B,m,f)})}function PE(u,B,f){f=Math.min(u.i.length,f);let m=u.l?l(u.l.Ka,u.l,u):null;e:{var O=u.i;let we=-1;for(;;){let it=["count="+f];we==-1?f>0?(we=O[0].g,it.push("ofs="+we)):we=0:it.push("ofs="+we);let Me=!0;for(let lt=0;lt<f;lt++){var G=O[lt].g;let kn=O[lt].map;if(G-=we,G<0)we=Math.max(0,O[lt].g-100),Me=!1;else try{G="req"+G+"_"||"";try{var ne=kn instanceof Map?kn:Object.entries(kn);for(let[vs,Nr]of ne){let Or=Nr;o(Nr)&&(Or=ln(Nr)),it.push(G+vs+"="+encodeURIComponent(Or))}}catch(vs){throw it.push(G+"type="+encodeURIComponent("_badmap")),vs}}catch{m&&m(kn)}}if(Me){ne=it.join("&");break e}}ne=void 0}return u=u.i.splice(0,f),B.G=u,ne}function NE(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;_e||C(),he||(_e(),he=!0),T.add(B,u),u.A=0}}function KB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Bo(l(u.Da,u),xE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,OE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Bo(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Vt(10),Tc(this),OE(this))};function $B(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function OE(u){u.g=new vr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=On(u.na);je(B,"RID","rpc"),je(B,"SID",u.M),je(B,"AID",u.K),je(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&je(B,"TO",u.ia),je(B,"TYPE","xmlhttp"),To(u,B),u.u&&u.o&&jB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=yc(On(B)),f.u=null,f.R=!0,oE(f,u)}r.Va=function(){this.C!=null&&(this.C=null,Tc(this),KB(this),Vt(19))};function Ac(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function kE(u,B){var f=null;if(u.g==B){Ac(u),$B(u),u.g=null;var m=2}else if(GB(u.h,B))f=B.G,dE(u.h,B),m=1;else return;if(u.I!=0){if(B.o)if(m==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var O=u.D;m=Cc(),w(m,new nE(m,f)),bc(u)}else NE(u);else if(O=B.m,O==3||O==0&&B.X>0||!(m==1&&qb(u,B)||m==2&&KB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),O){case 1:As(u,5);break;case 4:As(u,10);break;case 3:As(u,6);break;default:As(u,2)}}}function xE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function As(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),m=u.Ua;let O=!m;m=new Sr(m||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||mo(m,"https"),yc(m),O?Vb(m.toString(),f):Mb(m.toString(),f)}else Vt(2);u.I=0,u.l&&u.l.pa(B),FE(u),SE(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Vt(2)):(this.j.info("Failed to ping google.com"),Vt(1))};function FE(u){if(u.I=0,u.ja=[],u.l){let B=fE(u.h);(B.length!=0||u.i.length!=0)&&(g(u.ja,B),g(u.ja,u.i),u.h.i.length=0,E(u.i),u.i.length=0),u.l.oa()}}function LE(u,B,f){var m=f instanceof Sr?On(f):new Sr(f);if(m.g!="")B&&(m.g=B+"."+m.g),Co(m,m.u);else{var O=a.location;m=O.protocol,B=B?B+"."+O.hostname:O.hostname,O=+O.port;let G=new Sr(null);m&&mo(G,m),B&&(G.g=B),O&&Co(G,O),f&&(G.h=f),m=G}return f=u.G,B=u.wa,f&&B&&je(m,f,B),je(m,"VER",u.ka),To(u,m),m}function VE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new Je(new wc({ab:f})):new Je(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function ME(){}r=ME.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function vc(){}vc.prototype.g=function(u,B){return new Xt(u,B)};function Xt(u,B){N.call(this),this.g=new vE(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!D(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!D(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new Ui(this)}d(Xt,N),Xt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Xt.prototype.close=function(){qB(this.g)},Xt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=ln(u),u=f);B.i.push(new Rb(B.Ya++,u)),B.I==3&&bc(B)},Xt.prototype.N=function(){this.g.l=null,delete this.j,qB(this.g),delete this.g,Xt.Z.N.call(this)};function GE(u){OB.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(GE,OB);function UE(){kB.call(this),this.status=1}d(UE,kB);function Ui(u){this.g=u}d(Ui,ME),Ui.prototype.ra=function(){w(this.g,"a")},Ui.prototype.qa=function(u){w(this.g,new GE(u))},Ui.prototype.pa=function(u){w(this.g,new UE)},Ui.prototype.oa=function(){w(this.g,"b")},vc.prototype.createWebChannel=vc.prototype.g,Xt.prototype.send=Xt.prototype.o,Xt.prototype.open=Xt.prototype.m,Xt.prototype.close=Xt.prototype.close,af=lr.createWebChannelTransport=function(){return new vc},sf=lr.getStatEventTarget=function(){return Cc()},rf=lr.Event=Is,ml=lr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ec.NO_ERROR=0,Ec.TIMEOUT=8,Ec.HTTP_ERROR=6,Wo=lr.ErrorCode=Ec,rE.COMPLETE="complete",nf=lr.EventType=rE,XC.EventType=lo,lo.OPEN="a",lo.CLOSE="b",lo.ERROR="c",lo.MESSAGE="d",N.prototype.listen=N.prototype.J,Yi=lr.WebChannel=XC,oS=lr.FetchXmlHttpFactory=wc,Je.prototype.listenOnce=Je.prototype.K,Je.prototype.getLastError=Je.prototype.Ha,Je.prototype.getLastErrorCode=Je.prototype.ya,Je.prototype.getStatus=Je.prototype.ca,Je.prototype.getResponseJson=Je.prototype.La,Je.prototype.getResponseText=Je.prototype.la,Je.prototype.send=Je.prototype.ea,Je.prototype.setWithCredentials=Je.prototype.Fa,tf=lr.XhrIo=Je}).apply(typeof gl<"u"?gl:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var q=class Us{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Us.CLASS_NL|Us.DOT_NL;static PERL=Us.CLASS_NL|Us.ONE_LINE|Us.PERL_X|Us.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},It={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Zo=128,Bf=new Int32Array(Zo),df=new Int32Array(Zo),Cl=65535;for(let r=0;r<Zo;r++)r>=97&&r<=122?Bf[r]=r-32:Bf[r]=r,r>=65&&r<=90?df[r]=r+32:df[r]=r;var K=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Zo)return Bf[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>Cl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>Cl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Zo)return df[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>Cl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>Cl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},_=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},uS="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",rw=new Uint8Array(256);for(let r=0;r<64;r++)rw[uS.charCodeAt(r)]=r;var sw=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=rw[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},y=(r,e)=>{let t=sw(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},cS=r=>{let e=sw(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},El=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Mt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=cS("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new _(y("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new El({C:()=>new _(y("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new _(y("AfgDgB",!0)),Cf:()=>new _(y("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new _(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new _(y("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new _(y("gg2B--B",!0)),L:()=>new _(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new _(y("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new _(y("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new _(y("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new _(y("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new _(y("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new _(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new _(y("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new _(y("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new _(y("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new _(y("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new _(y("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new _(y("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new _(y("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new _(y("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new _(y("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new _(y("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new _(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new _(y("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new _(y("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new _(y("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new _(y("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new _(y("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new _(y("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new _(y("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new _(y("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new _(y("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new _(y("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new _(y("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new _(y("ohIA",!0)),Zp:()=>new _(y("phIA",!0)),Zs:()=>new _(y("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new _(y("wBJIFbF",!0)),Alphabetic:()=>new _(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new _(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new _(y("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new _(y("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new _(y("7-8DE",!0)),Emoji_Modifier_Base:()=>new _(y("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new _(y("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new _(y("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new _(y("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new _(y("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new _(y("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new _(y("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new _(y("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new _(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new _(y("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new El({Adlam:()=>new _(y("go6DrCFJFB",!0)),Ahom:()=>new _(y("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new _(y("ggxCmS",!0)),Arabic:()=>new _(y("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new _(y("xpBlBDxBDCks9BE",!0)),Avestan:()=>new _(y("g4iC1BEG",!0)),Balinese:()=>new _(y("g4GsCCxB",!0)),Bamum:()=>new _(y("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new _(y("w26CdDF",!0)),Batak:()=>new _(y("g+GzBJD",!0)),Bengali:()=>new _(y("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new _(y("g17CYDY",!0)),Bhaiksuki:()=>new _(y("ggnCICsBCNLc",!0)),Bopomofo:()=>new _(y("qXB6wLqBxDf",!0)),Brahmi:()=>new _(y("ggkCtCFjBKA",!0)),Braille:()=>new _(y("ggK-H",!0)),Buginese:()=>new _(y("gwGbDB",!0)),Buhid:()=>new _(y("g6FT",!0)),Canadian_Aboriginal:()=>new _(y("ggF-TxRlC7tgCP",!0)),Carian:()=>new _(y("g1gCwB",!0)),Caucasian_Albanian:()=>new _(y("wphCzBMA",!0)),Chakma:()=>new _(y("gokC0BCR",!0)),Cham:()=>new _(y("gwqB2BKNDJDD",!0)),Cherokee:()=>new _(y("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new _(y("w9jCb",!0)),Common:()=>new _(y("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new _(y("ifNxkKzDGG",!0)),Cuneiform:()=>new _(y("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new _(y("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new _(y("w8rCiD",!0)),Cyrillic:()=>new _(y("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new _(y("gghCvC",!0)),Devanagari:()=>new _(y("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new _(y("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new _(y("ggmC7B",!0)),Duployan:()=>new _(y("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new _(y("ggsC1iBL68D",!0)),Elbasan:()=>new _(y("gohCnB",!0)),Elymaic:()=>new _(y("g-jCW",!0)),Ethiopic:()=>new _(y("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new _(y("gqjClBEcJB",!0)),Georgian:()=>new _(y("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new _(y("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new _(y("w5gCa",!0)),Grantha:()=>new _(y("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new _(y("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new _(y("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new _(y("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new _(y("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new _(y("go4C5B",!0)),Han:()=>new _(y("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new _(y("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new _(y("gojCnBJJ",!0)),Hanunoo:()=>new _(y("g5FU",!0)),Hatran:()=>new _(y("gniCSCBGE",!0)),Hebrew:()=>new _(y("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new _(y("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new _(y("giiCVCI",!0)),Inherited:()=>new _(y("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new _(y("g7iCSGH",!0)),Inscriptional_Parthian:()=>new _(y("g6iCVDH",!0)),Javanese:()=>new _(y("gsqBtCDJFB",!0)),Kaithi:()=>new _(y("gkkCiCLA",!0)),Kannada:()=>new _(y("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new _(y("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new _(y("g4nCQCoBEc",!0)),Kayah_Li:()=>new _(y("goqBtBCA",!0)),Kharoshthi:()=>new _(y("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new _(y("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new _(y("g8F9CDJHJnPf",!0)),Khojki:()=>new _(y("gwkCRCuB",!0)),Khudawadi:()=>new _(y("w1kC6BGJ",!0)),Kirat_Rai:()=>new _(y("gq7C5B",!0)),Lao:()=>new _(y("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new _(y("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new _(y("ggH3BEOEC",!0)),Limbu:()=>new _(y("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new _(y("gwhC2JKVLH",!0)),Linear_B:()=>new _(y("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new _(y("wmpBvBx1eA",!0)),Lycian:()=>new _(y("g0gCc",!0)),Lydian:()=>new _(y("gpiCZGA",!0)),Mahajani:()=>new _(y("wqkCmB",!0)),Makasar:()=>new _(y("g3nCY",!0)),Malayalam:()=>new _(y("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new _(y("giCbDA",!0)),Manichaean:()=>new _(y("g2iCmBFL",!0)),Marchen:()=>new _(y("wjnCfDVCN",!0)),Masaram_Gondi:()=>new _(y("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new _(y("gy7C6C",!0)),Meetei_Mayek:()=>new _(y("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new _(y("gg6DkGDP",!0)),Meroitic_Cursive:()=>new _(y("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new _(y("gsiCf",!0)),Miao:()=>new _(y("g47CqCF4BIQ",!0)),Modi:()=>new _(y("gwlCkCMJ",!0)),Mongolian:()=>new _(y("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new _(y("gy6CeCJFB",!0)),Multani:()=>new _(y("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new _(y("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new _(y("gkiCeJI",!0)),Nag_Mundari:()=>new _(y("wm5DpB",!0)),Nandinagari:()=>new _(y("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new _(y("gsGrBFZHKEB",!0)),Newa:()=>new _(y("gglC7CCE",!0)),Nko:()=>new _(y("g+B6BDC",!0)),Nushu:()=>new _(y("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new _(y("go4DsBENDJFB",!0)),Ogham:()=>new _(y("g0Fc",!0)),Ol_Chiki:()=>new _(y("wiHvB",!0)),Ol_Onal:()=>new _(y("wu5DqBFA",!0)),Old_Hungarian:()=>new _(y("gkjCyBOyBIF",!0)),Old_Italic:()=>new _(y("g4gCjBKC",!0)),Old_North_Arabian:()=>new _(y("g0iCf",!0)),Old_Permic:()=>new _(y("w6gCqB",!0)),Old_Persian:()=>new _(y("g9gCjBFN",!0)),Old_Sogdian:()=>new _(y("g4jCnB",!0)),Old_South_Arabian:()=>new _(y("gziCf",!0)),Old_Turkic:()=>new _(y("ggjCoC",!0)),Old_Uyghur:()=>new _(y("w7jCZ",!0)),Oriya:()=>new _(y("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new _(y("wlhCjBFjB",!0)),Osmanya:()=>new _(y("gkhCdDJ",!0)),Pahawh_Hmong:()=>new _(y("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new _(y("gjiCf",!0)),Pau_Cin_Hau:()=>new _(y("g2mC4B",!0)),Phags_Pa:()=>new _(y("giqB3B",!0)),Phoenician:()=>new _(y("goiCbEA",!0)),Psalter_Pahlavi:()=>new _(y("g8iCRIDNG",!0)),Rejang:()=>new _(y("wpqBjBMA",!0)),Runic:()=>new _(y("g1FqCEK",!0)),Samaritan:()=>new _(y("ggCtBDO",!0)),Saurashtra:()=>new _(y("gkqBlCJL",!0)),Sharada:()=>new _(y("gskC-ChsCH",!0)),Shavian:()=>new _(y("wihCvB",!0)),Siddham:()=>new _(y("gslC1BDlB",!0)),Sidetic:()=>new _(y("gqiCZ",!0)),SignWriting:()=>new _(y("gg2DrUQECO",!0)),Sinhala:()=>new _(y("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new _(y("w5jCpB",!0)),Sora_Sompeng:()=>new _(y("wmkCYIJ",!0)),Soyombo:()=>new _(y("wymCyC",!0)),Sundanese:()=>new _(y("g8G-BhIH",!0)),Sunuwar:()=>new _(y("g+mChBPJ",!0)),Syloti_Nagri:()=>new _(y("ggqBsB",!0)),Syriac:()=>new _(y("g4BNC7BDCxIK",!0)),Tagalog:()=>new _(y("g4FVKA",!0)),Tagbanwa:()=>new _(y("g7FMCCCB",!0)),Tai_Le:()=>new _(y("wqGdDE",!0)),Tai_Tham:()=>new _(y("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new _(y("g0qBiCZE",!0)),Tai_Yo:()=>new _(y("g25DeCVJB",!0)),Takri:()=>new _(y("g0lC5BHJ",!0)),Tamil:()=>new _(y("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new _(y("wz6CuCCJ",!0)),Tangut:()=>new _(y("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new _(y("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new _(y("g8BxB",!0)),Thai:()=>new _(y("hwD5BGb",!0)),Tibetan:()=>new _(y("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new _(y("wpL3BIBPA",!0)),Tirhuta:()=>new _(y("gklCnCJJ",!0)),Todhri:()=>new _(y("guhCzB",!0)),Tolong_Siki:()=>new _(y("wtnCrBFJ",!0)),Toto:()=>new _(y("w04De",!0)),Tulu_Tigalari:()=>new _(y("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new _(y("g8gCdCA",!0)),Unknown:()=>new _(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new _(y("gopBrJ",!0)),Vithkuqi:()=>new _(y("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new _(y("g24D5BGA",!0)),Warang_Citi:()=>new _(y("glmCyCNA",!0)),Yezidi:()=>new _(y("g0jCpBCCDB",!0)),Yi:()=>new _(y("ggoBskBE2B",!0)),Zanabazar_Square:()=>new _(y("gwmCnC",!0))});static FOLD_CATEGORIES=new El({L:()=>new _(y("laA",!0)),LC:()=>new _(y("laA",!0)),Ll:()=>new _(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new _(y("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new _(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new _(y("5cgBgBlgHAB",!1)),Mn:()=>new _(y("5cgBgBlgHAB",!1)),Emoji:()=>new _(y("8mJA",!0)),Extended_Pictographic:()=>new _(y("8mJA",!0)),Lowercase:()=>new _(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new _(y("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new _(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new El({Common:()=>new _(y("8cgBgB",!1)),Greek:()=>new _(y("1FwUwU",!1)),Inherited:()=>new _(y("5cgBgBlgHAB",!1))})},of=null,re=class dt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===dt.RUNE_ERROR||e>=dt.MIN_HIGH_SURROGATE&&e<=dt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=dt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&dt.is32(e,t)}static isPrint(e){return e<=dt.MAX_LATIN1?e>=32&&e<dt.MAX_ASCII||e>=161&&e!==173:dt.is(Mt.Print,e)}static simpleFold(e){if(Mt.CASE_ORBIT.has(e))return Mt.CASE_ORBIT.get(e);if(e<=dt.MAX_ASCII){let t=K.toLowerCase(e);return t!==e?t:K.toUpperCase(e)}return e}static foldOrbits(){if(of===null){let e=Array.from(Mt.CASE_ORBIT.keys());for(let i=0;i<=dt.MAX_ASCII;i++)Mt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>dt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=dt.simpleFold(t[i]);a!==t[i];a=dt.simpleFold(a))s.push(a)}n[t.length]=s.length,of={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return of}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=dt.MAX_ASCII&&t<=dt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=dt.simpleFold(e);n!==e;n=dt.simpleFold(n))if(n===t)return!0;return!1}},eu=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Re=class extends eu{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Yo=class extends eu{constructor(r){super(r),this.name="RE2JSCompileException"}},Kt=class extends eu{constructor(r){super(r),this.name="RE2JSGroupException"}},iw=class extends eu{constructor(r){super(r),this.name="RE2JSFlagsException"}},Tl=class extends eu{constructor(r){super(r),this.name="RE2JSInternalException"}},Cf=256,aw=new Uint8Array(Cf);for(let r=0;r<Cf;r++)aw[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var uf=null,cf=null,J=class Se{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Se.typeName(e)}static checkPattern(e){if(!Se.isString(e))throw new TypeError(`The pattern must be a string, not ${Se.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Se.checkInput(e),!Se.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Se.isString(e)&&!Se.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Se.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Se.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Se.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Se.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Se.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Se.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Se.isString(e))throw new TypeError(`${t} must be a string, not ${Se.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Se.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Se.typeName(e)}`)}static checkFlags(e){let t=It.MULTILINE|It.DOTALL|It.CASE_INSENSITIVE|It.DISABLE_UNICODE_GROUPS|It.LONGEST_MATCH|It.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new iw("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return K.CODES[0]<=e&&e<=K.CODES[9]||K.CODES.a<=e&&e<=K.CODES.z||K.CODES.A<=e&&e<=K.CODES.Z}static unhex(e){return K.CODES[0]<=e&&e<=K.CODES[9]?e-K.CODES[0]:K.CODES.a<=e&&e<=K.CODES.f?e-K.CODES.a+10:K.CODES.A<=e&&e<=K.CODES.F?e-K.CODES.A+10:-1}static escapeRune(e){let t="";if(re.isPrint(e))Se.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case K.CODES['"']:t+='\\"';break;case K.CODES["\\"]:t+="\\\\";break;case K.CODES["	"]:t+="\\t";break;case K.CODES[`
`]:t+="\\n";break;case K.CODES["\r"]:t+="\\r";break;case K.CODES["\b"]:t+="\\b";break;case K.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>re.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Cf?aw[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Se.EMPTY_BEGIN_TEXT|Se.EMPTY_BEGIN_LINE),e===10&&(n|=Se.EMPTY_BEGIN_LINE),t<0&&(n|=Se.EMPTY_END_TEXT|Se.EMPTY_END_LINE),t===10&&(n|=Se.EMPTY_END_LINE),Se.isWordRune(e)!==Se.isWordRune(t)?n|=Se.EMPTY_WORD_BOUNDARY:n|=Se.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Se.checkString(e,"The text to quote"),Se.toText(e).split("").map(t=>Se.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>re.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return uf||(uf=new TextEncoder),uf.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===re.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===re.MIN_LOW_SURROGATE?(i=re.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){cf||(cf=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return cf.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-re.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(re.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(re.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},ow=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},$s=class ff{static Encoding=ow(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===ff.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===ff.Encoding.UTF_16}},by=class extends $s{constructor(r=null){super(),this.given=r,this.bytes=J.toBytes(r),this.bytes!==null&&J.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return $s.Encoding.UTF_8}asCharSequence(){return J.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},lS=class extends $s{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return $s.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return J.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Ks=class{static utf16(r){return J.checkStringInput(r),new lS(J.toText(r))}static utf8(r){return J.checkInput(r),J.isByteArray(r)?new by(r):new by(J.stringToUtf8ByteArray(J.toText(r)))}},Gt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},hS=class Xi extends Gt{static RUNE_ERROR_STEP=re.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),J.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Gt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Xi.RUNE_ERROR_STEP;if(e+n>this.end)return Xi.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return Xi.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return Xi.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Xi.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:re.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:re.RUNE_ERROR}return J.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},BS=class extends Gt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Gt.EOF();let e=this.charSequence.charCodeAt(r);if(e<re.MIN_HIGH_SURROGATE||e>re.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=re.MIN_LOW_SURROGATE&&t<=re.MAX_LOW_SURROGATE?(e-re.MIN_HIGH_SURROGATE)*1024+(t-re.MIN_LOW_SURROGATE)+re.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return J.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},xe=class{static fromUTF8(r,e=0,t=r.length,n=t){return new hS(J.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return J.checkStringInput(r),r=J.toText(r),t=t??r.length,new BS(r,e,t,n??t)}},Ay=class uw{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return J.checkString(e,"The text to quote"),e=J.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===K.CODES["\\"]||s===K.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===K.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof $s?this.resetMatcherInput(t):J.isByteArray(t)?this.resetMatcherInput(Ks.utf8(t)):this.resetMatcherInput(Ks.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=q.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof $s||(J.isByteArray(e)?e=Ks.utf8(e):e=Ks.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(J.isString(e)){e=J.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Kt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(J.isString(e)){e=J.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Kt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(J.isString(e)){e=J.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Kt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Kt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Kt(`Group index out of bounds: ${J.describe(e)}`);if(!this.hasMatch)throw new Kt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Kt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,q.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,q.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Kt(`start index out of bounds: ${J.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?xe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):xe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,q.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?J.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(J.checkString(e,"The replacement"),e=J.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===K.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Kt("character to be escaped is missing");n=i,i++;continue}if(a===K.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Kt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(K.CODES[0]<=o&&o<=K.CODES[9]){let c=o-K.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<K.CODES[0]||d>K.CODES[9]||c*10+d-K.CODES[0]>this.patternGroupCount)break;c=c*10+d-K.CODES[0]}if(c>this.patternGroupCount)throw new Kt(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===K.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==K.CODES["}"];)c++;if(c>=s)throw new Kt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new Kt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===K.CODES.$)s+="$",i+=2;else if(c===K.CODES["&"])s+=this.group(0),i+=2;else if(c===K.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===K.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let p=this.group(h);p!==null&&(s+=p)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===K.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){J.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":J.toText(e),o=null;if(i){if(this.groupCount()>=uw.MAX_REPLACER_ARGS)throw new Kt("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},M=class ft{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return ft.RUNE<=e&&e<=ft.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=J.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?re.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?re.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case ft.ALT:return`alt -> ${this.out}, ${this.arg}`;case ft.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case ft.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case ft.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case ft.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case ft.FAIL:return"fail";case ft.NOP:return`nop -> ${this.out}`;case ft.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case ft.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case ft.RUNE:return this.runes===null?"rune <null>":["rune ",ft.escapeRunes(this.runes),(this.arg&q.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case ft.RUNE1:return`rune1 ${ft.escapeRunes(this.runes)} -> ${this.out}`;case ft.RUNE_ANY:return`any -> ${this.out}`;case ft.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},vy=class cw{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,cw.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},dS=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},lw=class pf{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new pf;return t.prog=e.prog,t.re2=e,t.q0=new vy(t.prog.numInst()),t.q1=new vy(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?J.emptyInts():J.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===J.EMPTY_ALL||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,p=this.q1,E=e.step(c),g=E>>3,P=E&7,F=-1,$=0;E!==Gt.EOF()&&(E=e.step(c+P),F=E>>3,$=E&7);let ee=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,ee):this.spawnLookbehinds(d,c,ee));;){if(d.mainThreads===0){if((i&J.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==q.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&F!==this.re2.prefixRune&&e.canCheckPrefix()){let _e=e.index(this.re2,c);if(_e<0)break;c+=_e,E=e.step(c),g=E>>3,P=E&7,E=e.step(c+P),F=E>>3,$=E&7,ee=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===q.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,ee)));let Q=c+P;if(ee=e.context(Q),this.step(d,p,c,Q,g,ee,n,c===e.endPos()),P===0||this.ncap===0&&this.matched)break;c+=P,g=F,P=$,g!==-1&&(E=e.step(c+P),F=E>>3,$=E&7);let ie=d;d=p,p=ie}return d.clear(),p.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===J.EMPTY_ALL)return[];if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,p=-1,E=0;l!==Gt.EOF()&&(l=e.step(i+d),p=l>>3,E=l&7);let g=i===0?J.emptyOpContext(-1,h):e.context(i),P=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((s&J.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&i!==0));){(i===0||n===q.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let F=i+d;g=e.context(F);for(let ee=0;ee<o.size;ee++){let Q=o.densePcs[ee],ie=this.prog.inst[Q];if(ie.op!==M.MATCH&&!M.isRuneOp(ie.op))continue;let _e=o.threadOf[ee]*this.ncap,he=!1;switch(ie.op){case M.MATCH:if(n===q.ANCHOR_BOTH&&i!==e.endPos())break;P.add(ie.arg);break;case M.RUNE:he=ie.matchRune(h);break;case M.RUNE1:he=h===ie.runes[0];break;case M.RUNE_ANY:he=!0;break;case M.RUNE_ANY_NOT_NL:he=h!==10;break;default:continue}he&&this.add(c,ie.out,F,o.denseCaps,_e,g)}if(o.clear(),d===0)break;i+=d,h=p,d=E,h!==-1&&(l=e.step(i+d),p=l>>3,E=l&7);let $=o;o=c,c=$}return c.clear(),Array.from(P).sort((F,$)=>F-$)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],p=this.prog.inst[d];if(p.op!==M.MATCH&&!M.isRuneOp(p.op))continue;let E=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[E])continue;let g=!1;switch(p.op){case M.MATCH:if(o===q.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[E+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,E)),l||(e.size=0),this.matched=!0;break;case M.RUNE:g=p.matchRune(i);break;case M.RUNE1:g=i===p.runes[0];break;case M.RUNE_ANY:g=!0;break;case M.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,p.out,s,e.denseCaps,E,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&M.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>pf.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case M.FAIL:t=0;break;case M.ALT:case M.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case M.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case M.NOP:t=d.out;break;case M.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case M.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case M.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case M.MATCH:case M.RUNE:case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let p=e.threads*this.ncap;e.threadOf[h]=e.threads++,p+this.ncap>e.denseCaps.length&&e.growCaps(p+this.ncap),this.copyCaps(e.denseCaps,p,s,i)}t=0;break;default:throw new Tl("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},fS=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},Sy=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},Ry=(r,e,t,n)=>r.flag===t&&Sy(r.nfaStates,e)&&Sy(r.matchIDs,n),lf=[],Qo=-1,_l=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Ef.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Ef=class pt{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===M.LB_WRITE||s===M.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case M.RUNE:case M.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&q.FOLD_CASE)!==0)for(let a=re.simpleFold(i.runes[0]);a!==i.runes[0];a=re.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case M.RUNE_ANY_NOT_NL:t(10,10);break;case M.EMPTY_WIDTH:(i.arg&(J.EMPTY_BEGIN_LINE|J.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(J.EMPTY_WORD_BOUNDARY|J.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(re.MAX_LATIN1+1);for(let s=0;s<=re.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=re.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case M.ALT:case M.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case M.NOP:case M.CAPTURE:s.push(o.out);break;case M.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=fS(e,t,n),i=this.stateCache.get(s);if(i instanceof _l){if(Ry(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(Ry(i[c],e,t,n))return i[c]}let a=pt.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new _l(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof _l?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:pt.ARRAY_OVERHEAD+pt.ELEMENT_SIZE*t.length;return pt.STATE_OVERHEAD+pt.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof _l?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&pt.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=pt.FLAG_MATCH),i|=s.needflags<<pt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=pt.TABLE_OVERHEAD+pt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===q.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===q.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let ee=i[t];if(ee!==null)return ee}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>pt.FLAG_NEED_SHIFT,o=e.flag&pt.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=J.EMPTY_END_LINE,l|=J.EMPTY_BEGIN_LINE),n===Qo&&(c|=J.EMPTY_END_LINE|J.EMPTY_END_TEXT);let h=(e.flag&pt.FLAG_LAST_WORD)!==0,d=n!==Qo&&J.isWordRune(n);c|=d===h?J.EMPTY_NO_WORD_BOUNDARY:J.EMPTY_WORD_BOUNDARY;let p=e.nfaStates;(c&~o&a)!==0&&(p=this.closure(p,c).pcs);let E=[],g=!1,P=lf;for(let ee=0;ee<p.length;ee++){let Q=this.prog.getInst(p[ee]);Q.op===M.MATCH?(g||(g=!0,P=[]),P.push(Q.arg)):n!==Qo&&M.isRuneOp(Q.op)&&Q.matchRune(n)&&E.push(Q.out)}P.length>1&&P.sort((ee,Q)=>ee-Q),s===q.UNANCHORED&&n!==Qo&&E.push(this.prog.start);let F=l;g&&(F|=pt.FLAG_MATCH),d&&(F|=pt.FLAG_LAST_WORD);let $=this.makeState(E,F,P);return $===null?null:(i[t]=$,$)}start(e,t){let n=e.context(t),s;if((n&J.EMPTY_BEGIN_TEXT)!==0)s=J.EMPTY_BEGIN_TEXT|J.EMPTY_BEGIN_LINE;else if((n&J.EMPTY_BEGIN_LINE)!==0)s=J.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&J.isWordRune(a>>3);s=(n&J.EMPTY_WORD_BOUNDARY)!==0!==o?pt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,lf),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,lf),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<pt.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===q.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),p=d>>3,E=d&7;if(E===0)break;let g=p<=re.MAX_LATIN1?o[p]:this.runeClass(p),P=c&&s.next!==null?s.next[g]:null;if(P===null&&(P=this.stepOrReset(s,g,p,n,h,l),P===null))return null;if(s=P,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=E}return s=this.stepOrReset(s,this.numClasses,Qo,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==q.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==q.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},pS=32,gS=500,hf=256,mS=262144,CS=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(hf),this.jobArg=new Uint8Array(hf),this.jobPos=new Int32Array(hf),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+pS-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==M.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case M.FAIL:break;case M.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case M.ALT_MATCH:{let d=r.prog.getInst(h.out);if(M.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case M.RUNE:{let d=e.step(c);if(d===Gt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case M.RUNE1:{let d=e.step(c);if(d===Gt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case M.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===Gt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case M.RUNE_ANY:{let d=e.step(c);if(d===Gt.EOF())break;c+=d&7,a=h.out;continue}case M.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case M.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case M.NOP:a=h.out;continue;case M.MATCH:{if(s===q.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case M.LB_WRITE:case M.LB_CHECK:throw new Tl("Backtracker cannot evaluate Lookbehind instructions");default:throw new Tl("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},yl=[],wl=class hw{static shouldBacktrack(e){return e.numInst()<=gS}static maxBitStateLen(e){return hw.shouldBacktrack(e)?Math.floor(mS/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===J.EMPTY_ALL||(s===q.ANCHOR_START||s===q.ANCHOR_BOTH)&&n!==0||(a&J.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=yl.length>0?yl.pop():new CS,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&J.EMPTY_BEGIN_TEXT)!==0||s!==q.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let E=t.index(e,n);if(E<0)break;n+=E}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let p=t.step(n);d=p===Gt.EOF()?0:p&7}}if(!l)return yl.push(o),null;let h=i===0?[]:J.toArray(o.matchcap.subarray(0,i));return yl.push(o),h}},Py=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},ES=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,p=E=>{let g=E?r:e,P=E?a:o,F=E?t:n;return d>0&&g[P]<=c[d]?!1:(c.push(g[P],g[P+1]),E?a+=2:o+=2,d+=2,l.push(F),!0)};for(;a<s||o<i;)if(o>=i?h=p(!0):a>=s||e[o]<r[a]?h=p(!1):h=p(!0),!h)return null;return{merged:c,next:l}},_S=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new M(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},yS=r=>{let e=new _S(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==M.ALT&&n.op!==M.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==M.ALT&&a.op!==M.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==M.ALT&&a.op!==M.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===M.ALT||o.op===M.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},wS=r=>{let e=new Py(r.inst.length),t=new Py(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=gf.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case M.ALT:case M.ALT_MATCH:{let d=s[h.out],p=s[h.arg];if(d&&p)return!1;if(p){let F=h.out;h.out=h.arg,h.arg=F;let $=d;d=p,p=$}d&&(s[l]=!0,h.op=M.ALT_MATCH);let E=n[h.out]||[],g=n[h.arg]||[];if(!a(E.length+g.length))return!1;let P=ES(E,g,h.out,h.arg);if(!P)return!1;n[l]=new Int32Array(P.merged),h.next=new Uint32Array(P.next);break}case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case M.MATCH:case M.FAIL:s[l]=h.op===M.MATCH;break;case M.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&q.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=re.simpleFold(p);E!==p;E=re.simpleFold(E))d.push(E,E);if(d.sort((E,g)=>E-g),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let p=0;p<h.runes.length;p++)d.push(h.runes[p])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&q.FOLD_CASE)!==0){let p=h.runes[0];d.push(p,p);for(let E=re.simpleFold(p);E!==p;E=re.simpleFold(E))d.push(E,E);d.sort((E,g)=>E-g)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=M.RUNE;break}case M.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,re.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case M.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,re.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let p=h.length-1,E=h[p],g=r.inst[E];if(d[p]===0){if(t.contains(E)){h.pop(),d.pop();continue}t.insert(E)}let P=0;switch(g.op){case M.ALT:case M.ALT_MATCH:P=2;break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:P=1}if(d[p]<P){h.push(d[p]===0?g.out:g.arg),d[p]++,d.push(0);continue}if(h.pop(),d.pop(),!o(E))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},DS=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:case M.RUNE:break;case M.CAPTURE:case M.EMPTY_WIDTH:case M.NOP:case M.MATCH:case M.FAIL:r.inst[t].next=null;break;case M.RUNE1:case M.RUNE_ANY:case M.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},gf=class mf{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=mf.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==M.EMPTY_WIDTH||(t.arg&J.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===M.ALT||e.inst[i].op===M.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case M.ALT:case M.ALT_MATCH:if(o===M.MATCH||e.inst[a.arg].op===M.MATCH)return null;break;case M.EMPTY_WIDTH:if(o===M.MATCH){if((a.arg&J.EMPTY_END_TEXT)===J.EMPTY_END_TEXT)continue;return null}break;default:if(o===M.MATCH&&n)return null}}let s=yS(e);return s=wS(s),s!==null&&DS(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===M.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,p=Gt.EOF(),E=-1,g=0;l!==Gt.EOF()&&(p=t.step(n+d),p!==Gt.EOF()&&(E=p>>3,g=p&7));let P=t.context(n),F=a.start,$;for(;;){switch($=a.inst[F],F=$.out,$.op){case M.MATCH:return s===q.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:J.toArray(o));case M.RUNE:if(!$.matchRune(h))return null;break;case M.RUNE1:if(h!==$.runes[0])return null;break;case M.RUNE_ANY:break;case M.RUNE_ANY_NOT_NL:if(h===10)return null;break;case M.ALT:case M.ALT_MATCH:F=mf.next($,h);continue;case M.FAIL:return null;case M.NOP:continue;case M.EMPTY_WIDTH:if(($.arg&~P)!==0)return null;continue;case M.CAPTURE:$.arg<o.length&&(o[$.arg]=n);continue;default:throw new Tl("bad inst")}if(d===0)break;n+=d,P=E===-1?t.context(n):J.emptyOpContext(h,E),h=E,d=g,h!==-1&&(p=t.step(n+d),p!==Gt.EOF()?(E=p>>3,g=p&7):(E=-1,g=0))}return c?i===0?[]:J.toArray(o):null}},A=class ue{static Op=ow(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ue.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===K.CODES["-"]?"\\":""}static fromRegexp(e){let t=new ue(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ue.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ue.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ue.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ue.Op.EMPTY_MATCH:e+="(?:)";break;case ue.Op.STAR:case ue.Op.PLUS:case ue.Op.QUEST:case ue.Op.REPEAT:{let t=this.subs[0];switch(t.op>ue.Op.CAPTURE||t.op===ue.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ue.Op.STAR:e+="*";break;case ue.Op.PLUS:e+="+";break;case ue.Op.QUEST:e+="?";break;case ue.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&q.NON_GREEDY)!==0&&(e+="?");break}case ue.Op.CONCAT:for(let t of this.subs)t.op===ue.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ue.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case ue.Op.LITERAL:(this.flags&q.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=J.escapeRune(t);(this.flags&q.FOLD_CASE)!==0&&(e+=")");break;case ue.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ue.Op.ANY_CHAR:e+="(?s:.)";break;case ue.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ue.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ue.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ue.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ue.Op.BEGIN_TEXT:e+="\\A";break;case ue.Op.END_TEXT:(this.flags&q.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ue.Op.BEGIN_LINE:e+="^";break;case ue.Op.END_LINE:e+="$";break;case ue.Op.WORD_BOUNDARY:e+="\\b";break;case ue.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ue.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===re.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=ue.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=ue.quoteIfHyphen(s),e+=J.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=ue.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=ue.quoteIfHyphen(s),e+=J.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===ue.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!ue.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<ue.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case ue.Op.ALTERNATE:case ue.Op.CONCAT:return e.subs.length;case ue.Op.STAR:case ue.Op.PLUS:case ue.Op.QUEST:case ue.Op.REPEAT:case ue.Op.CAPTURE:case ue.Op.PLB:case ue.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof ue)||e.op!==t.op)return!1;switch(e.op){case ue.Op.END_TEXT:if((e.flags&q.WAS_DOLLAR)!==(t.flags&q.WAS_DOLLAR))return!1;break;case ue.Op.LITERAL:case ue.Op.CHAR_CLASS:if((e.flags&q.FOLD_CASE)!==(t.flags&q.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case ue.Op.ALTERNATE:case ue.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case ue.Op.STAR:case ue.Op.PLUS:case ue.Op.QUEST:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY))return!1;break;case ue.Op.REPEAT:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case ue.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case ue.Op.PLB:case ue.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},_f=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},Ny=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let P=0;for(let F=0;F<g.length;F++){let $=P*e+g[F],ee=t.get($);ee===void 0&&(ee=n.length,t.set($,ee),n.push(P),s.push(g[F]),i.push(i[P]+1),a.push(0)),P=ee}a[P]=1}let o=n.length,c=new Int32Array(o-1);for(let g=1;g<o;g++)c[g-1]=g;c.sort((g,P)=>n[g]-n[P]||s[g]-s[P]);let l=new Int32Array(o+1);for(let g=1;g<o;g++)l[n[g]+1]++;for(let g=0;g<o;g++)l[g+1]+=l[g];let h=new Int32Array(o-1);for(let g=0;g<c.length;g++)h[g]=s[c[g]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let g=0;g<o;g++)d[g]=g;d.sort((g,P)=>i[g]-i[P]);let p=new Int32Array(o),E=Uint8Array.from(a);for(let g=1;g<o;g++){let P=d[g],F=n[P];if(F!==0){let $=p[F],ee=this.next($,s[P]);for(;ee<0&&$!==0;)$=p[$],ee=this.next($,s[P]);p[P]=ee>=0?ee:0}E[P]|=E[p[P]]}this.fail=p,this.match=E,this.maxLength=i.reduce((g,P)=>Math.max(g,P),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},IS=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},ye=class Zi{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Zi.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new Ny(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new Ny(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Zi.Type.NONE:return!0;case Zi.Type.EXACT:return this.occursFrom(e,t,n);case Zi.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Zi.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},TS=class ea{static build(e){if(!e)return new ye(ye.Type.NONE);let t=_f.walk(e,ea.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===ye.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>ea.leaf(e),enter:e=>ea.enter(e),child:(e,t,n)=>ea.child(e,t,n),leave:(e,t)=>ea.leave(e,t)};static leaf(e){if(e.op!==A.Op.LITERAL)return new ye(ye.Type.NONE);if(e.runes.length===0||(e.flags&q.FOLD_CASE)!==0)return new ye(ye.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(re.isUnsearchable(e.runes[s]))return new ye(ye.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new ye(ye.Type.EXACT);return n.str=t,n.bytes=J.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case A.Op.CAPTURE:case A.Op.PLUS:return{result:void 0,subs:null,sub:null};case A.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new ye(ye.Type.NONE)};case A.Op.CONCAT:return{result:void 0,pf:new ye(ye.Type.AND),subs:[]};case A.Op.ALTERNATE:return{result:void 0,pf:new ye(ye.Type.OR),subs:[]};default:return{result:new ye(ye.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===ye.Type.AND){if(n.type===ye.Type.NONE)return;if(n.type===ye.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===ye.Type.NONE){t.result=new ye(ye.Type.NONE);return}if(n.type===ye.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===ye.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===ye.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>ye.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new ye(ye.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new ye(ye.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==ye.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>ye.MAX_AC_UNITS?new ye(ye.Type.NONE):(n.allExact=!0,n.cost=1,n):o>ye.MAX_SCANS?new ye(ye.Type.NONE):(n.cost=o,n)}},dn=class{constructor(r=0,e=0){this.head=r,this.tail=e}},bS=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new M(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case M.ALT:case M.ALT_MATCH:e.push(n.out,n.arg);break;case M.MATCH:case M.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===M.NOP||e.op===M.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!M.isRuneOp(e.op)||e.runes.length!==1)return[e.op===M.MATCH,r];for(;M.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&q.FOLD_CASE)===0&&!re.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===M.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case M.EMPTY_WIDTH:r|=t.arg;break;case M.FAIL:return-1;case M.CAPTURE:case M.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new dn(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Ae=class{constructor(r,e){this.sign=r,this.cls=e}},Oy=[48,57],ky=[9,10,12,13,32,32],xy=[48,57,65,90,95,95,97,122],Fy=new Map([["\\d",new Ae(1,Oy)],["\\D",new Ae(-1,Oy)],["\\s",new Ae(1,ky)],["\\S",new Ae(-1,ky)],["\\w",new Ae(1,xy)],["\\W",new Ae(-1,xy)]]),Ly=[48,57,65,90,97,122],Vy=[65,90,97,122],My=[0,127],Gy=[9,9,32,32],Uy=[0,31,127,127],Hy=[48,57],jy=[33,126],qy=[97,122],Ky=[32,126],$y=[33,47,58,64,91,96,123,126],Jy=[9,13,32,32],zy=[65,90],Wy=[48,57,65,90,95,95,97,122],Qy=[48,57,65,70,97,102],Yy=new Map([["[:alnum:]",new Ae(1,Ly)],["[:^alnum:]",new Ae(-1,Ly)],["[:alpha:]",new Ae(1,Vy)],["[:^alpha:]",new Ae(-1,Vy)],["[:ascii:]",new Ae(1,My)],["[:^ascii:]",new Ae(-1,My)],["[:blank:]",new Ae(1,Gy)],["[:^blank:]",new Ae(-1,Gy)],["[:cntrl:]",new Ae(1,Uy)],["[:^cntrl:]",new Ae(-1,Uy)],["[:digit:]",new Ae(1,Hy)],["[:^digit:]",new Ae(-1,Hy)],["[:graph:]",new Ae(1,jy)],["[:^graph:]",new Ae(-1,jy)],["[:lower:]",new Ae(1,qy)],["[:^lower:]",new Ae(-1,qy)],["[:print:]",new Ae(1,Ky)],["[:^print:]",new Ae(-1,Ky)],["[:punct:]",new Ae(1,$y)],["[:^punct:]",new Ae(-1,$y)],["[:space:]",new Ae(1,Jy)],["[:^space:]",new Ae(-1,Jy)],["[:upper:]",new Ae(1,zy)],["[:^upper:]",new Ae(-1,zy)],["[:word:]",new Ae(1,Wy)],["[:^word:]",new Ae(-1,Wy)],["[:xdigit:]",new Ae(1,Qy)],["[:^xdigit:]",new Ae(-1,Qy)]]),Xy=new WeakMap,Vr=class Hs{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=J.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Xy.get(e)??Math.max(Hs.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Xy.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Hs.isClean(this.r,this.len))return this;Hs.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&q.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Hs.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=re.MIN_FOLD&&t>=re.MAX_FOLD)return this.appendRange(e,t);if(t<re.MIN_FOLD||e>re.MAX_FOLD)return this.appendRange(e,t);e<re.MIN_FOLD&&(this.appendRange(e,re.MIN_FOLD-1),e=re.MIN_FOLD),t>re.MAX_FOLD&&(this.appendRange(re.MAX_FOLD+1,t),t=re.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=re.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=re.MAX_RUNE&&this.appendRange(t,re.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=re.MAX_RUNE&&this.appendRange(t,re.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=re.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=re.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Hs().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Hs.charClassToString(this.r,this.len)}},AS=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=J.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},bl=class oe{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new _(new Uint32Array([0,re.MAX_RUNE,1]));static ASCII_TABLE=new _(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new _(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:oe.ANY_TABLE,fold:oe.ANY_TABLE,sign:1}:e==="Ascii"?{tab:oe.ASCII_TABLE,fold:oe.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Mt.CATEGORIES.get("Cn"),fold:Mt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Mt.CATEGORIES.get("LC"),fold:Mt.FOLD_CATEGORIES.get("LC"),sign:1}:Mt.CATEGORIES.has(e)?{tab:Mt.CATEGORIES.get(e),fold:Mt.FOLD_CATEGORIES.get(e),sign:1}:Mt.SCRIPTS.has(e)?{tab:Mt.SCRIPTS.get(e),fold:Mt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<re.MIN_FOLD||e>re.MAX_FOLD)return e;let t=e,n=e;for(e=re.simpleFold(e);e!==n;e=re.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===A.Op.EMPTY_MATCH)return null;if(e.op===A.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===A.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new A(A.Op.LITERAL);return n.flags=t,n.runes=J.stringToRunes(e),n}static parse(e,t){return new oe(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=oe.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=oe.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Re(oe.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&re.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==K.CODES._&&!J.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=K.CODES[0]&&e.peek()<=K.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===K.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===A.Op.LITERAL&&e.runes.length===1||e.op===A.Op.CHAR_CLASS||e.op===A.Op.ANY_CHAR_NOT_NL||e.op===A.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case A.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case A.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case A.Op.ANY_CHAR_NOT_NL:return t!==K.CODES[`
`];case A.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case A.Op.ANY_CHAR:break;case A.Op.ANY_CHAR_NOT_NL:oe.matchRune(t,K.CODES[`
`])&&(e.op=A.Op.ANY_CHAR);break;case A.Op.CHAR_CLASS:{let n=new Vr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===A.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case A.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=A.Op.CHAR_CLASS,e.runes=new Vr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Re(oe.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case K.CODES[1]:case K.CODES[2]:case K.CODES[3]:case K.CODES[4]:case K.CODES[5]:case K.CODES[6]:case K.CODES[7]:if(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7])break;case K.CODES[0]:{let s=n-K.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7]);i++)s=s*8+e.peek()-K.CODES[0],e.skip(1);return s}case K.CODES.x:{if(!e.more())break;if(n=e.pop(),n===K.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===K.CODES["}"])break;let c=J.unhex(n);if(c<0||(o=o*16+c,o>re.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=J.unhex(n);if(!e.more())break;n=e.pop();let i=J.unhex(n);if(s<0||i<0)break;return s*16+i}case K.CODES.a:return K.CODES["\x07"];case K.CODES.f:return K.CODES["\f"];case K.CODES.n:return K.CODES[`
`];case K.CODES.r:return K.CODES["\r"];case K.CODES.t:return K.CODES["	"];case K.CODES.v:return K.CODES["\v"];default:if(n<=re.MAX_ASCII&&!J.isalnum(n))return n}throw new Re(oe.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Re(oe.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?oe.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===A.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new A(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>oe.MAX_RUNES)throw new Re(oe.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>oe.MAX_SIZE)throw new Re(oe.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===A.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(oe.MAX_SIZE/this.repeats)?this.repeats=oe.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(oe.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,oe.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case A.Op.LITERAL:n=e.runes.length;break;case A.Op.PLB:case A.Op.NLB:n=4+t.get(e.subs[0]);break;case A.Op.CAPTURE:case A.Op.STAR:n=2+t.get(e.subs[0]);break;case A.Op.PLUS:case A.Op.QUEST:n=1+t.get(e.subs[0]);break;case A.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case A.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case A.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>oe.MAX_HEIGHT)throw new Re(oe.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<oe.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!A.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===A.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~q.FOLD_CASE))return null;e.op=A.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~q.FOLD_CASE}else if(e.op===A.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&re.simpleFold(e.runes[0])===e.runes[2]&&re.simpleFold(e.runes[2])===e.runes[0]||e.op===A.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&re.simpleFold(e.runes[0])===e.runes[1]&&re.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|q.FOLD_CASE))return null;e.op=A.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|q.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==A.Op.LITERAL||i.op!==A.Op.LITERAL||(s.flags&q.FOLD_CASE)!==(i.flags&q.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(A.Op.LITERAL);return n.flags=t,(t&q.FOLD_CASE)!==0&&(e=oe.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=oe.MAX_GROUP_DEPTH)throw new Re(oe.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(A.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&q.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=q.NON_GREEDY),a!==-1))throw new Re(oe.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new Re(oe.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(A.isPseudoOp(l.op))throw new Re(oe.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===A.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new Re(oe.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===A.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(A.Op.EMPTY_MATCH)):this.repush(this.collapse(e,A.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(A.Op.NO_MATCH)):this.repush(this.collapse(e,A.Op.ALTERNATE))}cleanAlt(e){e.op===A.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Vr.isClean(e.runes,e.runes.length))&&(e.runes=new Vr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===re.MAX_RUNE?(e.runes=new Int32Array(0),e.op=A.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===re.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=A.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===A.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===A.Op.CONCAT&&this.size!==null,s=t===A.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let p=0;p<d.subs.length;p++)c[l++]=d.subs[p];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=oe.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=oe.MAX_HEIGHT)throw new Re(oe.ERR_NESTING_DEPTH);let l=this.hoist(s,A.Op.ALTERNATE);n=oe.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=oe.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(A.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===A.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===A.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&q.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(A.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=oe.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(oe.isCharClass(e.first)||e.first.op===A.Op.REPEAT&&e.first.min===e.first.max&&oe.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&oe.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)oe.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===A.Op.EMPTY_MATCH&&e[s+1].op===A.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===A.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===A.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=A.Op.EMPTY_MATCH,e.subs=A.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===A.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=A.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===A.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=A.Op.EMPTY_MATCH,e.subs=A.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(A.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&q.LITERAL)!==0)return oe.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new AS(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case K.CODES["("]:if((this.flags&q.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&q.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case K.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case K.CODES[")"]:this.parseRightParen(),s.skip(1);break;case K.CODES["^"]:(this.flags&q.ONE_LINE)!==0?this.op(A.Op.BEGIN_TEXT):this.op(A.Op.BEGIN_LINE),s.skip(1);break;case K.CODES.$:(this.flags&q.ONE_LINE)!==0?this.op(A.Op.END_TEXT).flags|=q.WAS_DOLLAR:this.op(A.Op.END_LINE),s.skip(1);break;case K.CODES["."]:(this.flags&q.DOT_NL)!==0?this.op(A.Op.ANY_CHAR):this.op(A.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case K.CODES["["]:this.parseClass(s);break;case K.CODES["*"]:case K.CODES["+"]:case K.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case K.CODES["*"]:a=A.Op.STAR;break;case K.CODES["+"]:a=A.Op.PLUS;break;case K.CODES["?"]:a=A.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case K.CODES["{"]:{let a=s.pos(),o=oe.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&re.MAX_BMP)<<16>>16,this.repeat(A.Op.REPEAT,t,n,i,s,e);break}case K.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&q.PERL_X)!==0&&s.more())switch(s.pop()){case K.CODES.A:this.op(A.Op.BEGIN_TEXT);break e;case K.CODES.b:this.op(A.Op.WORD_BOUNDARY);break e;case K.CODES.B:this.op(A.Op.NO_WORD_BOUNDARY);break e;case K.CODES.C:throw new Re(oe.ERR_INVALID_ESCAPE,"\\C");case K.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let p=l.codePointAt(d);this.literal(p),d+=J.charCount(p)}break e}case K.CODES.z:this.op(A.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(A.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Vr;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new Vr;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(oe.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Re(oe.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Re(oe.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!oe.isValidCaptureName(l))throw new Re(oe.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new Re(oe.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case K.CODES.i:s|=q.FOLD_CASE,a=!0;break;case K.CODES.m:s&=~q.ONE_LINE,a=!0;break;case K.CODES.s:s|=q.DOT_NL,a=!0;break;case K.CODES.U:s|=q.NON_GREEDY,a=!0;break;case K.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case K.CODES[":"]:case K.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===K.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Re(oe.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(A.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===A.Op.VERTICAL_BAR&&oe.isCharClass(this.stack[e-1])&&oe.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return oe.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===A.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Re(oe.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==A.Op.LEFT_PAREN)throw new Re(oe.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(oe.hasCapture(e))throw new Re(oe.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=A.Op.PLB:t.op=A.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=A.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&q.PERL_X)===0||!e.more()||e.pop()!==K.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=Fy.has(s)?Fy.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&q.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Yy.has(i)?Yy.get(i):null;if(a===null)throw new Re(oe.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&q.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&q.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===K.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==K.CODES["{"])a=J.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===K.CODES["^"]&&(s=0-s,a=a.substring(1));let o=oe.unicodeTable(a);if(o===null)throw new Re(oe.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&q.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new Vr().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(A.Op.CHAR_CLASS);n.flags=this.flags;let s=new Vr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&q.CLASS_NL)===0&&s.appendRange(K.CODES[`
`],K.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==K.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&q.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Re(oe.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=oe.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=oe.parseClassChar(e,t),l<c)throw new Re(oe.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&q.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},vS=new Int32Array([0,K.CODES[`
`]-1,K.CODES[`
`]+1,re.MAX_RUNE]),Zy=new Int32Array([0,re.MAX_RUNE]),Dl=class{constructor(r=0,e=new dn,t=!1){this.i=r,this.out=e,this.nullable=t}},Bw=class Xo{static FIXED_INSTS=2;static compileRegexp(e){let t=new Xo,n=t.compile(e);return t.prog.patch(n.out,t.newInst(M.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Xo;if(e.length===0)return t.prog.start=t.newInst(M.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(M.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(M.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new bS,this.maxInst=bl.MAX_SIZE+Xo.FIXED_INSTS,this.newInst(M.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Yo(`${bl.ERR_LARGE}: the program needs more than ${this.maxInst-Xo.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Dl(this.prog.numInst()-1,new dn,!0)}nop(){let e=this.newInst(M.NOP);return e.out=new dn(e.i<<1,e.i<<1),e}fail(){return new Dl}cap(e){let t=this.newInst(M.CAPTURE);return t.out=new dn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Dl(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new dn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new dn(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(M.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new dn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new dn(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Dl(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(M.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new dn(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(M.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=q.FOLD_CASE,(e.length!==1||re.simpleFold(e[0])===e[0])&&(t&=~q.FOLD_CASE),s.arg=t,n.out=new dn(n.i<<1,n.i<<1),(t&q.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=M.RUNE1:e.length===2&&e[0]===0&&e[1]===re.MAX_RUNE?s.op=M.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===K.CODES[`
`]-1&&e[2]===K.CODES[`
`]+1&&e[3]===re.MAX_RUNE&&(s.op=M.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(M.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(Zy,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(M.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new dn(c.i<<1,c.i<<1),c}compile(e){return _f.walk(e,this.walker)}leaf(e){switch(e.op){case A.Op.NO_MATCH:return this.fail();case A.Op.EMPTY_MATCH:return this.nop();case A.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case A.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case A.Op.ANY_CHAR_NOT_NL:return this.rune(vS,0);case A.Op.ANY_CHAR:return this.rune(Zy,0);case A.Op.BEGIN_LINE:return this.empty(J.EMPTY_BEGIN_LINE);case A.Op.END_LINE:return this.empty(J.EMPTY_END_LINE);case A.Op.BEGIN_TEXT:return this.empty(J.EMPTY_BEGIN_TEXT);case A.Op.END_TEXT:return this.empty(J.EMPTY_END_TEXT);case A.Op.WORD_BOUNDARY:return this.empty(J.EMPTY_WORD_BOUNDARY);case A.Op.NO_WORD_BOUNDARY:return this.empty(J.EMPTY_NO_WORD_BOUNDARY);case A.Op.CONCAT:case A.Op.ALTERNATE:return this.nop();default:throw new Yo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return{result:void 0,sub:null};case A.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case A.Op.CONCAT:case A.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Yo("regexp: unhandled case in compile")}}child(e,t,n){e.op===A.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===A.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case A.Op.PLB:case A.Op.NLB:return this.lookBehind(t.sub,e.lb);case A.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case A.Op.STAR:return this.star(t.sub,(e.flags&q.NON_GREEDY)!==0);case A.Op.PLUS:return this.plus(t.sub,(e.flags&q.NON_GREEDY)!==0);case A.Op.QUEST:return this.quest(t.sub,(e.flags&q.NON_GREEDY)!==0);case A.Op.CONCAT:case A.Op.ALTERNATE:return t.f;default:throw new Yo("regexp: unhandled case in compile")}}},dw=class Rt{static simplify(e){return e===null?null:_f.walk(e,Rt.WALKER)}static WALKER={leaf:e=>Rt.leaf(e),enter:e=>Rt.enter(e),child:(e,t,n,s)=>Rt.child(e,t,n,s),leave:(e,t)=>Rt.leave(e,t)};static leaf(e){if(e.op===A.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new A(A.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===re.MAX_RUNE)return new A(A.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===re.MAX_RUNE)return new A(A.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.CAPTURE:case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return{result:void 0,subs:null,sub:null};case A.Op.CONCAT:case A.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case A.Op.REPEAT:return e.min===0&&e.max===0?{result:new A(A.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===A.Op.CONCAT){if(n.op===A.Op.NO_MATCH){t.result=new A(A.Op.NO_MATCH);return}if(n.op===A.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===A.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===A.Op.NO_MATCH){t.changed=!0;return}if(n.op===A.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case A.Op.PLB:case A.Op.NLB:case A.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=A.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case A.Op.CONCAT:case A.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new A(e.op===A.Op.CONCAT?A.Op.EMPTY_MATCH:A.Op.NO_MATCH);if(n.length===1)return n[0];let s=A.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case A.Op.STAR:case A.Op.PLUS:case A.Op.QUEST:return Rt.simplify1(e.op,e.flags,t.sub,e);case A.Op.REPEAT:return Rt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Rt.simplify1(A.Op.STAR,e.flags,t,null);if(e.min===1)return Rt.simplify1(A.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Rt.simplify1(A.Op.PLUS,e.flags,t,null)),Rt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Rt.simplify1(A.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Rt.simplify1(A.Op.QUEST,e.flags,Rt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Rt.concat(n):new A(A.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===A.Op.NO_MATCH)return new A(A.Op.NO_MATCH);if(i.op!==A.Op.EMPTY_MATCH){if(i.op===A.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new A(A.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new A(A.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===A.Op.EMPTY_MATCH)return n;if(n.op===A.Op.NO_MATCH)return e===A.Op.PLUS?n:new A(A.Op.EMPTY_MATCH);if(e===n.op&&(t&q.NON_GREEDY)===(n.flags&q.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&q.NON_GREEDY)===(t&q.NON_GREEDY)&&n===s.subs[0])return s;let i=new A(e);return i.flags=t,i.subs=[n],i}},SS=class js{static initTest(e){let t=js.compile(e),n=new js(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return js.compileImpl(e,q.PERL,!1)}static compilePOSIX(e){return js.compileImpl(e,q.POSIX,!0)}static compileImpl(e,t,n){let s=bl.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=TS.build(s);s=dw.simplify(s);let c=Bw.compileRegexp(s),l=new js(e,c,i,n);l.prefilter=o.type===ye.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=J.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return js.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=gf.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Ef(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===q.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===q.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new dS(this.prog):null}createPrefilterState(){return this.prefilter!==null?new IS(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===q.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return gf.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=wl.maxBitStateLen(this.prog)?wl.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=wl.maxBitStateLen(this.prog))return wl.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=lw.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof $s||(J.isByteArray(e)?e=Ks.utf8(e):e=Ks.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n,s):xe.fromUTF8(e.asBytes(),0,n,s),l=i===q.ANCHOR_BOTH?i:q.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n):xe.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=xe.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,q.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let p=o.step(i)&7;if(i+p>d[1]?i+=p:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,q.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let p=!0;if(d[1]===a){d[0]===c&&(p=!1);let E=e.step(a);E<0?a=i+1:a+=E&7}else a=d[1];c=d[1],p&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t);return n.length===0?null:n}},uk=class qs{static UNANCHORED=q.UNANCHORED;static ANCHOR_START=q.ANCHOR_START;static ANCHOR_BOTH=q.ANCHOR_BOTH;constructor(e=qs.UNANCHORED,t=0,n=8388608){if(![qs.UNANCHORED,qs.ANCHOR_START,qs.ANCHOR_BOTH].includes(e))throw new iw("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(J.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:J.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=q.PERL;(t&It.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&It.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Yo("Cannot add patterns after compile");J.checkPattern(e),e=J.toText(e);let t=e;(this.jsFlags&It.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&It.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&It.MULTILINE)!==0&&(t=`(?m)${t}`);let n=bl.parse(t,this.re2Flags);return this.regexps.push(dw.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Bw.compileSet(this.regexps),this.dfa=new Ef(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=J.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e),n=q.UNANCHORED;this.anchor===qs.ANCHOR_START?n=q.ANCHOR_START:this.anchor===qs.ANCHOR_BOTH&&(n=q.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=lw.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},fw=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],RS=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=re.MAX_RUNE&&e.push([t,re.MAX_RUNE]),e},Il=r=>`\\x{${r.toString(16).toUpperCase()}}`,pw=r=>r.map(([e,t])=>e===t?Il(e):`${Il(e)}-${Il(t)}`).join(""),ew=pw(fw),PS=pw(RS(fw)),NS="[^\\n\\r\\x{2028}\\x{2029}]",OS="unsupported named backreference",tw="unsupported class set syntax of the v flag",kS=class hr{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!hr.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!J.isString(e))return e;e=J.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],p=!1,E=null,g=0;for(;g<c;){let F=e[g];if(F==="\\"){if(g+1<c)switch(F=e[g+1],F){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<c){let Q=e[g+2].charCodeAt(0);if(Q>=65&&Q<=90||Q>=97&&Q<=122){let ie=Q%32;a+="\\x",a+=(ie>>4).toString(16).toUpperCase(),a+=(ie&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<c)if(e[g+2]==="{"){let Q=g+3,ie=!1,_e=!1;for(;Q<c;){let he=e[Q];if(he==="}"){_e=!0;break}if(!hr.isHexadecimal(he))break;ie=!0,Q++}if(_e&&ie){a+="\\x",g+=2,o=!0;continue}}else{let Q=hr.unicodeEscapeAt(e,g);if(Q>=0){let ie=Q>=55296&&Q<=56319?hr.unicodeEscapeAt(e,g+6):-1;ie>=56320&&ie<=57343?(a+=Il((Q-55296<<10)+(ie-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let Q=!1;if(g+2<c&&e[g+2]==="{"){let ie=g+3,_e=!1,he=!1;for(;ie<c;){let T=e[ie];if(T==="}"){he=!0;break}if(!hr.isHexadecimal(T))break;_e=!0,ie++}he&&_e&&(Q=!0)}else g+3<c&&hr.isHexadecimal(e[g+2])&&hr.isHexadecimal(e[g+3])&&(Q=!0);Q?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{l?(a+=F==="s"?ew:PS,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(F==="s"?"[":"[^")+ew+"]",g+=2),o=!0;continue}case"k":if(!l&&E===null){let Q=e[g+2]==="<"?e.indexOf(">",g+3):-1;E=Q<0?"\\k":e.substring(g,Q+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+F,g+=2;continue;default:{if(F==="q"&&l&&i)throw new Re(tw,e.substring(h));let Q=e.codePointAt(g+1);if(Q>=48&&Q<=57||Q>=65&&Q<=90||Q>=97&&Q<=122){let ie=J.charCount(Q);a+=e.substring(g+1,g+1+ie),g+=ie+1,o=!0}else{a+="\\";let ie=J.charCount(Q);a+=e.substring(g+1,g+1+ie),g+=ie+1}continue}}}else if(F==="/"){a+="\\/",g+=1,o=!0;continue}else if(F==="."&&!l&&n&&!s){a+=NS,g+=1,o=!0;continue}else{if(l&&i&&(F==="["||(F==="-"||F==="&")&&e[g+1]===F))throw new Re(tw,e.substring(h));if(l&&F==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(F==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}l||(h=g),l=!0}else if(F==="]")l=!1;else if(!l&&F==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<c&&!"=!>)".includes(e[g+3])){p=!0,a+="(?P<",g+=3,o=!0;continue}s=hr.dotAllInGroup(e,g+2,s)}}else!l&&F===")"&&d.length>0&&(s=d.pop())}let $=e.codePointAt(g),ee=J.charCount($);a+=e.substring(g,g+ee),g+=ee}if(p&&E!==null)throw new Re(OS,E);let P=o?a:e;return t.length>0?`(?${t})${P}`:P}},nw=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Al=class Mn{static CASE_INSENSITIVE=It.CASE_INSENSITIVE;static DOTALL=It.DOTALL;static MULTILINE=It.MULTILINE;static DISABLE_UNICODE_GROUPS=It.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=It.LONGEST_MATCH;static LOOKBEHINDS=It.LOOKBEHINDS;static quote(e){return J.quoteMeta(e)}static quoteReplacement(e,t=!1){return Ay.quoteReplacement(e,t)}static translateRegExp(e){return kS.translate(e)}static compile(e,t=0){J.checkPattern(e),J.checkFlags(t),e=J.toText(e);let n=e;(t&Mn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Mn.DOTALL)!==0&&(n=`(?s)${n}`),(t&Mn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=q.PERL;(t&Mn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&Mn.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND);let i=new Mn(e,t);return i.re2Input=SS.compileImpl(n,s,(t&Mn.LONGEST_MATCH)!==0),i}static matches(e,t){return Mn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Mn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return J.isByteArray(e)&&(e=Ks.utf8(e)),new Ay(this,e)}test(e){return J.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=J.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e);return this.re2Input.executeEngine(t,0,q.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?nw(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:J.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield nw(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */var Qa="13.5.0";function TD(r){Qa=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Bi=new kr("@firebase/firestore");function ua(){return Bi.logLevel}function z(r,...e){if(Bi.logLevel<=Ie.DEBUG){let t=e.map(Vm);Bi.debug(`Firestore (${Qa}): ${r}`,...t)}}function Xe(r,...e){if(Bi.logLevel<=Ie.ERROR){let t=e.map(Vm);Bi.error(`Firestore (${Qa}): ${r}`,...t)}}function mn(r,...e){if(Bi.logLevel<=Ie.WARN){let t=e.map(Vm);Bi.warn(`Firestore (${Qa}): ${r}`,...t)}}function Vm(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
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
 */function se(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,bD(r,n,t)}function bD(r,e,t){let n=`FIRESTORE (${Qa}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Xe(n),new Error(n)}function X(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||bD(e,s,n)}function ce(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xS(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */var Ca=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=xS(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function me(r,e){return r<e?-1:r>e?1:0}function Cu(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return yf(s)===yf(i)?me(s,i):yf(s)?1:-1}return me(r.length,e.length)}var FS=55296,LS=57343;function yf(r){let e=r.charCodeAt(0);return e>=FS&&e<=LS}function Ea(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function AD(r){return r+"\0"}/**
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
 */var He=class r{constructor(e,t){this.comparator=e,this.root=t||$n.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,$n.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,$n.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new da(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new da(this.root,e,this.comparator,!1)}getReverseIterator(){return new da(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new da(this.root,e,this.comparator,!0)}},da=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},$n=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw se(43730,{key:this.key,value:this.value});if(this.right.isRed())throw se(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw se(27949);return e+(this.isRed()?0:1)}};$n.EMPTY=null,$n.RED=!0,$n.BLACK=!1;$n.EMPTY=new class{constructor(){this.size=0}get key(){throw se(57766)}get value(){throw se(16141)}get color(){throw se(16727)}get left(){throw se(29726)}get right(){throw se(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new $n(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Fe=class r{constructor(e){this.comparator=e,this.data=new He(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ql(this.data.getIterator())}getIteratorFrom(e){return new ql(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},ql=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function ta(r){return r.hasNext()?r.getNext():void 0}/**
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
 */var U={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},W=class extends qt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var Un="__name__",Kl=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&se(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&se(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return me(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):Cu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return cr.fromString(e.substring(4,e.length-2))}},be=class r extends Kl{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new W(U.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},VS=/^[_a-zA-Z][_a-zA-Z0-9]*$/,nt=class ca extends Kl{construct(e,t,n){return new ca(e,t,n)}static isValidIdentifier(e){return VS.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ca.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Un}static keyField(){return new ca([Un])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new W(U.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new W(U.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new W(U.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new W(U.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ca(t)}static emptyPath(){return new ca([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nn=class r{constructor(e){this.fields=e,e.sort(nt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Fe(nt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ea(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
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
 */function di(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function ds(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function vD(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function SD(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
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
 */function RD(r,e,t){if(!t)throw new W(U.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function PD(r,e,t,n){if(e===!0&&n===!0)throw new W(U.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function gw(r){if(!te.isDocumentKey(r))throw new W(U.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function mw(r){if(te.isDocumentKey(r))throw new W(U.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Xu(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Zu(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":se(12329,{type:typeof r})}function Rn(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new W(U.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Zu(r);throw new W(U.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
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
 */function Ze(r,e){let t={typeString:r};return e&&(t.value=e),t}function ec(r,e){if(!Xu(r))throw new W(U.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new W(U.INVALID_ARGUMENT,t);return!0}/**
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
 */var Cw=-62135596800,Ew=1e6,Ge=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Ew);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new W(U.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new W(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new W(U.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Cw)throw new W(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new W(U.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Ew}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new W(U.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ec(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Cw;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ge._jsonSchemaVersion="firestore/timestamp/1.0",Ge._jsonSchema={type:Ze("string",Ge._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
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
 */var $l=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ve=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new $l("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ve.EMPTY_BYTE_STRING=new Ve("");var MS=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Er(r){if(X(!!r,39018),typeof r=="string"){let e=0,t=MS.exec(r);if(X(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ue(r.seconds),nanos:Ue(r.nanos)}}function Ue(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function An(r){return typeof r=="string"?Ve.fromBase64String(r):Ve.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ND="server_timestamp",OD="__type__",kD="__previous_value__",xD="__local_write_time__";function sB(r){return(r?.mapValue?.fields||{})[OD]?.stringValue===ND}function tc(r){let e=r.mapValue.fields[kD];return sB(e)?tc(e):e}function _a(r){let e=Er(r.mapValue.fields[xD].timestampValue);return new Ge(e.seconds,e.nanos)}/**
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
 */var Pf=class{constructor(e,t,n,s,i,a,o,c,l,h,d,p,E){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=p,this.grpcFlowControlWindow=E}},Jl="(default)",zr=class r{constructor(e,t){this.projectId=e,this.database=t||Jl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Jl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function FD(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new W(U.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new zr(r.options.projectId,e)}/**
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
 */var gt,fa,Nf,xl,Fl,au;Ye.C=59,Ye.p=646456993,Ye.m=-646457032,Ye.M=0xccccccccccccd00,Ye.oe=0x8000000000000000n,Ye.H=2147483648,Ye.te=0x00000000ffffffffn,Ye._e=0xffffffff00000000n,Ye.N=Math.log(10)/Math.log(2),Ye.B=1/Math.log(2),Ye.q=2147483647,Ye.S=0xffffffffn,Ye.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Ye.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Le=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Ye.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===Bt(r,gt,"f",fa)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===Bt(r,gt,"f",fa)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+Bt(r,gt,"m",Nf).call(r,this.u)+Bt(r,gt,"m",Nf).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Ye.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,Bt(r,gt,"m",au).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;Bt(r,gt,"m",xl).call(r,e,n);)t[s++]=Bt(r,gt,"m",Fl).call(r,e,n++);if(e[n]==="."){let c=++n;for(;Bt(r,gt,"m",xl).call(r,e,n);)t[s++]=Bt(r,gt,"m",Fl).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;Bt(r,gt,"m",xl).call(r,e,n);)if(c=10*c+Bt(r,gt,"m",Fl).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Ye.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};gt=Le,Nf=function(e){return e.toString(16).padStart(16,"0")},xl=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Fl=function(e,t){return e.codePointAt(t)-48},au=function(e){return e+Ye.q},fa={value:Number(Ye.S)},Le.he=new Le(!1,0,0n,0n),Le.Te=new Le(!0,0,0n,0n),Le.NaN=new Le(!1,Bt(Le,gt,"f",fa),1n<<63n,0n),Le.le=new Le(!0,Bt(Le,gt,"f",fa),0n,0n),Le.Ee=new Le(!1,Bt(Le,gt,"f",fa),0n,0n),new Le(!0,Bt(Le,gt,"m",au).call(Le,63),0n,0n),new Le(!1,Bt(Le,gt,"m",au).call(Le,0),0n,0n),new Le(!0,Bt(Le,gt,"m",au).call(Le,0),0n,0n);/**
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
 */var si=-1;function iB(r){return r==null}function ya(r){return r===0&&1/r==-1/0}function LD(r){return typeof r=="number"&&Number.isInteger(r)&&!ya(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function VD(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aB="__type__",oB="__vector__",fi="value",GS="server_timestamp",Mm="__min__",nc="__max__",Hn="__regex__",wa="pattern",Da="options",pi="__oid__",fs="__int__",_r="__decimal128__",fr="__request_timestamp__",Eu="seconds",_u="increment",Ia="__binary__",yr={nullValue:"NULL_VALUE"},ei={mapValue:{fields:{__type__:{stringValue:nc}}}},MD={mapValue:{fields:{[aB]:{stringValue:oB},[fi]:{arrayValue:{}}}}},Gm={mapValue:{fields:{[Mm]:{nullValue:"NULL_VALUE"}}}},Um={mapValue:{fields:{[nc]:{nullValue:"NULL_VALUE"}}}},GD={mapValue:{fields:{[pi]:{stringValue:""}}}},UD={mapValue:{fields:{[fr]:{mapValue:{fields:{[Eu]:{integerValue:0},[_u]:{integerValue:0}}}}}}},HD={mapValue:{fields:{[Hn]:{mapValue:{fields:{[wa]:{stringValue:""},[Da]:{stringValue:""}}}}}}},de,fn;(fn=de||(de={})).Pe="regexValue",fn.Ie="bsonObjectIdValue",fn.Re="int32Value",fn.Ae="decimal128Value",fn.Ve="bsonTimestampValue",fn.de="bsonBinaryValue",fn.fe="minKeyValue",fn.me="maxKeyValue",fn.pe="maxValue",fn.ge="vectorValue",fn.ye="serverTimestampValue",fn.we="regularMapValue";var _w={[oB]:de.ge,[nc]:de.pe,[GS]:de.ye},jD={[Hn]:de.Pe,[pi]:de.Ie,[fs]:de.Re,[_r]:de.Ae,[fr]:de.Ve,[Ia]:de.de,[Mm]:de.fe,[nc]:de.me},US=new Set(Object.values(jD)),Jt={booleanValue:!0},Et={booleanValue:!1};function st(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return se(28295,{value:r});switch(rc(r)){case de.ye:return 6;case de.pe:return 9007199254740991;case de.ge:return 14;case de.Pe:return 12;case de.Ie:return 10;case de.Re:case de.Ae:return 3;case de.Ve:return 5;case de.de:return 8;case de.fe:return 1;case de.me:return 16;default:return 15}}function Cn(r,e,t){if(r===e)return!0;let n=st(r);if(n!==st(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return _a(r).isEqual(_a(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=Er(i.timestampValue),c=Er(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return JD(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Ue(i.geoPointValue.latitude)===Ue(a.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(En(i)&&En(a))return KD(i,a)===0;if("integerValue"in i&&"integerValue"in a||Wr(i)&&Wr(a))return wu(i)===wu(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Ue(i.doubleValue),l=Ue(a.doubleValue);else{if(!o?.be)return!1;c=Ue(i.integerValue??i.doubleValue),l=Ue(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||ya(c)===ya(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return Ea(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Cn(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(di(c)!==di(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!Cn(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return $D(r,e)===0;case 12:return zD(r,e)===0;case 10:return WD(r,e)===0;default:return se(52216,{left:r})}}function yu(r,e){return(r.values||[]).find(t=>Cn(t,e))!==void 0}function kt(r,e){if(r===e)return 0;let t=st(r),n=st(e);if(t!==n)return me(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return me(r.booleanValue,e.booleanValue);case 3:return Du(r,e);case 4:return ww(r.timestampValue,e.timestampValue);case 6:return ww(_a(r),_a(e));case 7:return Cu(r.stringValue,e.stringValue);case 8:return JD(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=me(o[l],c[l]);if(h!==0)return h}return me(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=me(Ue(i.latitude),Ue(a.latitude));return o!==0?o:me(Ue(i.longitude),Ue(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Dw(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[fi]?.arrayValue,h=c[fi]?.arrayValue,d=me(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Dw(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===ei.mapValue&&a===ei.mapValue)return 0;if(i===ei.mapValue)return 1;if(a===ei.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let p=Cu(c[d],h[d]);if(p!==0)return p;let E=kt(o[c[d]],l[h[d]]);if(E!==0)return E}return me(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return $D(r,e);case 12:return zD(r,e);case 10:return WD(r,e);default:throw se(23264,{ve:t})}}function wu(r){let e;return e=Wr(r)?r.mapValue.fields[fs].integerValue:r.integerValue||r.doubleValue,Ue(e)}function qD(r){return r.mapValue.fields[_r].stringValue}function Du(r,e){if(En(r)||En(e))return KD(r,e);let t=wu(r),n=wu(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:me(t,n)}function KD(r,e){let t=yw(r),n=yw(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function yw(r){return En(r)?Le.fromString(qD(r)):Le.fromNumber(wu(r))}function ww(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return me(r,e);let t=Er(r),n=Er(e),s=me(t.seconds,n.seconds);return s!==0?s:me(t.nanos,n.nanos)}function Dw(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=kt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return me(t.length,n.length)}function $D(r,e){let t=r.mapValue.fields?.[fr].mapValue?.fields?.[Eu],n=e.mapValue.fields?.[fr].mapValue?.fields?.[Eu],s=r.mapValue.fields?.[fr].mapValue?.fields?.[_u],i=e.mapValue.fields?.[fr].mapValue?.fields?.[_u],a=Du(t,n);return a!==0?a:Du(s,i)}function Iw(r){if("bytesValue"in r)return{subtype:0,bytes:An(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Ia],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=An(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Ve.fromUint8Array(a)}}function JD(r,e){let t=Iw(r),n=Iw(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function zD(r,e){let t=r.mapValue.fields,n=t?.[Hn]?.mapValue?.fields?.[wa]?.stringValue??"",s=t?.[Hn]?.mapValue?.fields?.[Da]?.stringValue??"",i=e.mapValue.fields,a=i?.[Hn]?.mapValue?.fields?.[wa]?.stringValue??"",o=i?.[Hn]?.mapValue?.fields?.[Da]?.stringValue??"",c=Cu(n,a);return c!==0?c:me(s,o)}function WD(r,e){return Cu(r.mapValue.fields?.[pi]?.stringValue??"",e.mapValue.fields?.[pi]?.stringValue??"")}function Ta(r){return Of(r)}function Of(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=Er(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return An(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return te.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=Of(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${Of(t.fields[a])}`;return s+"}"})(r.mapValue):se(61005,{value:r})}function zl(r){switch(st(r)){case 0:case 2:return 4;case 3:return En(r)?16:8;case 4:case 11:return 16;case 6:let e=tc(r);return e?16+zl(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?An(r.bytesValue).approximateByteSize():Tw(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+zl(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Tw(r.mapValue);default:throw se(13486,{value:r})}}function Tw(r){let e=0;return ds(r.fields,(t,n)=>{e+=t.length+zl(n)}),e}function gi(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function jn(r){return!!r&&"integerValue"in r}function qn(r){return!!r&&"doubleValue"in r}function En(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return di(e)===1&&e[_r]&&!!e[_r].stringValue}function Wr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return di(e)===1&&e[fs]?.integerValue!==void 0}function wr(r){return jn(r)||qn(r)||!!r&&Wr(r)||!!r&&En(r)}function Qr(r){return!!r&&"arrayValue"in r}function rn(r){return!!r&&"nullValue"in r}function _t(r){return!(!qn(r)||!isNaN(Number(r.doubleValue)))||!(!En(r)||qD(r)!=="NaN")}function ii(r){return!!r&&"mapValue"in r}function rc(r){if(!r.mapValue?.fields)return de.we;let e=r.mapValue.fields,t=e[aB]?.stringValue;if(t&&_w[t])return _w[t];if(di(e)===1){let n=Object.keys(e);return jD[n[0]]??de.we}return de.we}function kf(r){return(r?.mapValue?.fields||{})[aB]?.stringValue===oB}function xf(r){return(r?.mapValue?.fields||{})[fi]?.arrayValue}function uu(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return ds(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=uu(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=uu(r.arrayValue.values[t]);return e}return{...r}}function HS(r){if("nullValue"in r)return yr;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return gi(zr.empty(),te.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return se(35942,{value:r});switch(rc(r)){case de.ge:return MD;case de.Ie:return GD;case de.Ve:return UD;case de.de:return{bytesValue:""};case de.Pe:return HD;case de.Re:case de.Ae:return{doubleValue:NaN};case de.fe:return Gm;case de.me:return Um;default:return{mapValue:{}}}}function jS(r){if("nullValue"in r)return Gm;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return UD;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return gi(zr.empty(),te.empty());if("referenceValue"in r)return GD;if("geoPointValue"in r)return HD;if("arrayValue"in r)return MD;if(!("mapValue"in r))return se(61959,{value:r});switch(rc(r)){case de.ge:return{mapValue:{}};case de.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case de.Ve:return{stringValue:""};case de.de:return gi(zr.empty(),te.empty());case de.Pe:return{arrayValue:{}};case de.Re:case de.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case de.fe:return{booleanValue:!1};case de.me:return ei;default:return Um}}function bw(r,e){let t=kt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function Aw(r,e){let t=kt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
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
 */var Tt=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!ii(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=uu(t)}setAll(e){let t=nt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=uu(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());ii(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Cn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];ii(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){ds(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(uu(this.value))}};function QD(r){let e=[];return ds(r.fields,(t,n)=>{let s=new nt([t]);if(ii(n)&&!(function(a){return US.has(rc(a))})(n)){let i=QD(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new nn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hm(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ya(e)?"-0":e}}function pa(r){return{integerValue:""+r}}function uB(r,e,t){return LD(e)?pa(e):Hm(r,e)}/**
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
 */var ba=class{constructor(){this._=void 0}};function qS(r,e,t){return r instanceof mi?(function(s,i){let a={fields:{[OD]:{stringValue:ND},[xD]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&sB(i)&&(i=tc(i)),i&&(a.fields[kD]=i),{mapValue:a}})(t,e):r instanceof Yr?XD(r,e):r instanceof Xr?ZD(r,e):r instanceof Zr?(function(s,i){let a=YD(s,i),o=vw(a)+vw(s.De);return En(a)||En(s.De)?{mapValue:{fields:{[_r]:{stringValue:o.toString()}}}}:Wr(a)?qn(s.De)?{doubleValue:o}:jn(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[fs]:pa(o)}}}:jn(a)&&(jn(s.De)||Wr(s.De))?pa(o):Hm(s.serializer,o)})(r,e):r instanceof Ci?(function(s,i){return!wr(i)||_t(s.De)?s.De:_t(i)?i:Du(s.De,i)<0?s.De:i})(r,e):r instanceof Ei?(function(s,i){return!wr(i)||_t(s.De)?s.De:_t(i)?i:Du(s.De,i)>0?s.De:i})(r,e):void 0}function KS(r,e,t){return r instanceof Yr?XD(r,e):r instanceof Xr?ZD(r,e):t}function YD(r,e){return r instanceof Zr?wr(e)?e:{integerValue:0}:null}var mi=class extends ba{},Yr=class extends ba{constructor(e){super(),this.elements=e}};function XD(r,e){let t=eI(e);for(let n of r.elements)t.some(s=>Cn(s,n))||t.push(n);return{arrayValue:{values:t}}}var Xr=class extends ba{constructor(e){super(),this.elements=e}};function ZD(r,e){let t=eI(e);for(let n of r.elements)t=t.filter(s=>!Cn(s,n));return{arrayValue:{values:t}}}var Iu=class extends ba{constructor(e,t){super(),this.serializer=e,this.De=t}},Zr=class extends Iu{},Ci=class extends Iu{},Ei=class extends Iu{};function vw(r){return jn(r)?Ue(r.integerValue):qn(r)?Ue(r.doubleValue):Wr(r)?Ue(r.mapValue.fields[fs].integerValue):En(r)?parseFloat(r.mapValue.fields[_r].stringValue):0}function eI(r){return Qr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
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
 */var Ff=class{constructor(e,t){this.field=e,this.transform=t}};function $S(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Yr&&s instanceof Yr||n instanceof Xr&&s instanceof Xr?Ea(n.elements,s.elements,Cn):n instanceof Zr&&s instanceof Zr||n instanceof Ci&&s instanceof Ci||n instanceof Ei&&s instanceof Ei?Cn(n.De,s.De):n instanceof mi&&s instanceof mi})(r.transform,e.transform)}var Lf=class{constructor(e,t){this.version=e,this.transformResults=t}},Ut=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Ll(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Aa=class{};function tI(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new _i(r.key,Ut.none()):new es(r.key,r.data,Ut.none());{let t=r.data,n=Tt.empty(),s=new Fe(nt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new vn(r.key,n,new nn(s.toArray()),Ut.none())}}function JS(r,e,t){r instanceof es?(function(s,i,a){let o=s.value.clone(),c=Rw(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof vn?(function(s,i,a){if(!Ll(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=Rw(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(nI(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function cu(r,e,t,n){return r instanceof es?(function(i,a,o,c){if(!Ll(i.precondition,a))return o;let l=i.value.clone(),h=Pw(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof vn?(function(i,a,o,c){if(!Ll(i.precondition,a))return o;let l=Pw(i.fieldTransforms,c,a),h=a.data;return h.setAll(nI(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return Ll(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function zS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=YD(n.transform,s||null);i!=null&&(t===null&&(t=Tt.empty()),t.set(n.field,i))}return t||null}function Sw(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ea(n,s,(i,a)=>$S(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var es=class extends Aa{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},vn=class extends Aa{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function nI(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function Rw(r,e,t){let n=new Map;X(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,KS(a,o,t[s]))}return n}function Pw(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,qS(i,a,e))}return n}var _i=class extends Aa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Wl=class extends Aa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var Dr=class{constructor(e,t){this.position=e,this.inclusive=t}};function Nw(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=te.comparator(te.fromName(a.referenceValue),t.key):n=kt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function Ow(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Cn(r.position[t],e.position[t]))return!1;return!0}/**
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
 */var Ql=class{},Te=class r extends Ql{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Gf(e,t,n):t==="array-contains"?new jf(e,n):t==="in"?new Yl(e,n):t==="not-in"?new qf(e,n):t==="array-contains-any"?new Kf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Uf(e,n):new Hf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(kt(t,this.value)):t!==null&&st(this.value)===st(t)&&this.matchesComparison(kt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return se(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Oe=class r extends Ql{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return va(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function va(r){return r.op==="and"}function Vf(r){return r.op==="or"}function jm(r){return rI(r)&&va(r)}function rI(r){for(let e of r.filters)if(e instanceof Oe)return!1;return!0}function Mf(r){if(r instanceof Te)return r.field.canonicalString()+r.op.toString()+Ta(r.value);if(jm(r))return r.filters.map(e=>Mf(e)).join(",");{let e=r.filters.map(t=>Mf(t)).join(",");return`${r.op}(${e})`}}function sI(r,e){return r instanceof Te?(function(n,s){return s instanceof Te&&n.op===s.op&&n.field.isEqual(s.field)&&Cn(n.value,s.value)})(r,e):r instanceof Oe?(function(n,s){return s instanceof Oe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&sI(a,s.filters[o]),!0):!1})(r,e):void se(19439)}function iI(r,e){let t=r.filters.concat(e);return Oe.create(t,r.op)}function aI(r){return r instanceof Te?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ta(t.value)}`})(r):r instanceof Oe?(function(t){return t.op.toString()+" {"+t.getFilters().map(aI).join(" ,")+"}"})(r):"Filter"}var Gf=class extends Te{constructor(e,t,n){super(e,t,n),this.key=te.fromName(n.referenceValue)}matches(e){let t=te.comparator(e.key,this.key);return this.matchesComparison(t)}},Uf=class extends Te{constructor(e,t){super(e,"in",t),this.keys=oI("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Hf=class extends Te{constructor(e,t){super(e,"not-in",t),this.keys=oI("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function oI(r,e){return(e.arrayValue?.values||[]).map(t=>te.fromName(t.referenceValue))}var jf=class extends Te{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Qr(t)&&yu(t.arrayValue,this.value)}},Yl=class extends Te{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&yu(this.value.arrayValue,t)}},qf=class extends Te{constructor(e,t){super(e,"not-in",t)}matches(e){if(yu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!yu(this.value.arrayValue,t)}},Kf=class extends Te{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Qr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>yu(this.value.arrayValue,n))}};/**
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
 */var yi=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function WS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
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
 */var fe=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Ge(0,0))}static max(){return new r(new Ge(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var bt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,fe.min(),fe.min(),fe.min(),Tt.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,fe.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,fe.min(),fe.min(),Tt.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,fe.min(),fe.min(),Tt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(fe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Tt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Tt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=fe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Sa=-1,wi=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function $f(r){return r.fields.find(e=>e.kind===2)}function Js(r){return r.fields.filter(e=>e.kind!==2)}wi.UNKNOWN_ID=-1;var ai=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ra=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,_n.min())}};function uI(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=fe.fromTimestamp(n===1e9?new Ge(t+1,0):new Ge(t,n));return new _n(s,te.empty(),e)}function cI(r){return new _n(r.readTime,r.key,Sa)}var _n=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(fe.min(),te.empty(),Sa)}static max(){return new r(fe.max(),te.empty(),Sa)}};function qm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=te.comparator(r.documentKey,e.documentKey),t!==0?t:me(r.largestBatchId,e.largestBatchId))}/**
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
 */var Jf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function zf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Jf(r,e,t,n,s,i,a)}function Xl(r){let e=ce(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Mf(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),iB(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Ta(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Ta(n)).join(",")),e.Me=t}return e.Me}function Km(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!WS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!sI(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!Ow(r.startAt,e.startAt)&&Ow(r.endAt,e.endAt)}function Br(r){return!!r.isCorePipeline}function $m(r){return!!r.path&&te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Zl(r,e){return r.filters.filter(t=>t instanceof Te&&t.field.isEqual(e))}function kw(r,e,t){let n=yr,s=!0;for(let i of Zl(r,e)){let a=yr,o=!0;switch(i.op){case"<":case"<=":a=HS(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Gm}bw({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];bw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function xw(r,e,t){let n=ei,s=!0;for(let i of Zl(r,e)){let a=ei,o=!0;switch(i.op){case">=":case">":a=jS(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Um}Aw({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];Aw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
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
 */var Di=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function lI(r,e,t,n,s,i,a,o){return new Di(r,e,t,n,s,i,a,o)}function Ya(r){return new Di(r)}function Fw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function QS(r){return te.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Jm(r){return r.collectionGroup!==null}function ga(r){let e=ce(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Fe(nt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new yi(i,n))}),t.has(nt.keyField().canonicalString())||e.Ne.push(new yi(nt.keyField(),n))}return e.Ne}function sn(r){let e=ce(r);return e.Be||(e.Be=YS(e,ga(r))),e.Be}function YS(r,e){if(r.limitType==="F")return zf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new yi(s.field,i)});let t=r.endAt?new Dr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Dr(r.startAt.position,r.startAt.inclusive):null;return zf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function cB(r,e){let t=r.filters.concat([e]);return new Di(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function eh(r,e,t){return new Di(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function XS(r,e){return Km(sn(r),sn(e))&&r.limitType===e.limitType}function lu(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>aI(s)).join(", ")}]`),iB(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Ta(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Ta(s)).join(",")),`Target(${n})`})(sn(r))}; limitType=${r.limitType})`}function lB(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):te.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of ga(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=Nw(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,ga(n),s)||n.endAt&&!(function(a,o,c){let l=Nw(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,ga(n),s))})(r,e)}function zm(r){return(e,t)=>{let n=!1;for(let s of ga(r)){let i=ZS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function ZS(r,e,t){let n=r.field.isKeyField()?te.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?kt(c,l):se(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return se(19790,{direction:r.dir})}}/**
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
 */var Wf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var et,ve;function eR(r){switch(r){case U.OK:return se(64938);case U.CANCELLED:case U.UNKNOWN:case U.DEADLINE_EXCEEDED:case U.RESOURCE_EXHAUSTED:case U.INTERNAL:case U.UNAVAILABLE:case U.UNAUTHENTICATED:return!1;case U.INVALID_ARGUMENT:case U.NOT_FOUND:case U.ALREADY_EXISTS:case U.PERMISSION_DENIED:case U.FAILED_PRECONDITION:case U.ABORTED:case U.OUT_OF_RANGE:case U.UNIMPLEMENTED:case U.DATA_LOSS:return!0;default:return se(15467,{code:r})}}function hI(r){if(r===void 0)return Xe("GRPC error has no .code"),U.UNKNOWN;switch(r){case et.OK:return U.OK;case et.CANCELLED:return U.CANCELLED;case et.UNKNOWN:return U.UNKNOWN;case et.DEADLINE_EXCEEDED:return U.DEADLINE_EXCEEDED;case et.RESOURCE_EXHAUSTED:return U.RESOURCE_EXHAUSTED;case et.INTERNAL:return U.INTERNAL;case et.UNAVAILABLE:return U.UNAVAILABLE;case et.UNAUTHENTICATED:return U.UNAUTHENTICATED;case et.INVALID_ARGUMENT:return U.INVALID_ARGUMENT;case et.NOT_FOUND:return U.NOT_FOUND;case et.ALREADY_EXISTS:return U.ALREADY_EXISTS;case et.PERMISSION_DENIED:return U.PERMISSION_DENIED;case et.FAILED_PRECONDITION:return U.FAILED_PRECONDITION;case et.ABORTED:return U.ABORTED;case et.OUT_OF_RANGE:return U.OUT_OF_RANGE;case et.UNIMPLEMENTED:return U.UNIMPLEMENTED;case et.DATA_LOSS:return U.DATA_LOSS;default:return se(39323,{code:r})}}(ve=et||(et={}))[ve.OK=0]="OK",ve[ve.CANCELLED=1]="CANCELLED",ve[ve.UNKNOWN=2]="UNKNOWN",ve[ve.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ve[ve.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ve[ve.NOT_FOUND=5]="NOT_FOUND",ve[ve.ALREADY_EXISTS=6]="ALREADY_EXISTS",ve[ve.PERMISSION_DENIED=7]="PERMISSION_DENIED",ve[ve.UNAUTHENTICATED=16]="UNAUTHENTICATED",ve[ve.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ve[ve.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ve[ve.ABORTED=10]="ABORTED",ve[ve.OUT_OF_RANGE=11]="OUT_OF_RANGE",ve[ve.UNIMPLEMENTED=12]="UNIMPLEMENTED",ve[ve.INTERNAL=13]="INTERNAL",ve[ve.UNAVAILABLE=14]="UNAVAILABLE",ve[ve.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var Sn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ds(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return SD(this.inner)}size(){return this.innerSize}};/**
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
 */var tR=new He(te.comparator);function at(){return tR}var BI=new He(te.comparator);function Ws(...r){let e=BI;for(let t of r)e=e.insert(t.key,t);return e}function dI(r){let e=BI;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function pn(){return hu()}function fI(){return hu()}function hu(){return new Sn(r=>r.toString(),(r,e)=>r.isEqual(e))}var nR=new He(te.comparator),rR=new Fe(te.comparator);function Ee(...r){let e=rR;for(let t of r)e=e.add(t);return e}var sR=new Fe(me);function Wm(){return sR}/**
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
 */var iR=null;/**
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
 */function aR(){return new TextEncoder}/**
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
 */var oR=new cr([4294967295,4294967295],0);function Lw(r){let e=aR().encode(r),t=new ef;return t.update(e),new Uint8Array(t.digest())}function Vw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new cr([t,n],0),new cr([s,i],0)]}var Qf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new ti(`Invalid padding: ${t}`);if(n<0)throw new ti(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new ti(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new ti(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=cr.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(cr.fromNumber(n)));return s.compare(oR)===1&&(s=new cr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=Lw(e),[n,s]=Vw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=Lw(e),[n,s]=Vw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},ti=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var Pa=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Tu.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(fe.min(),s,new He(me),at(),at(),Ee())}},Tu=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Ee(),Ee(),Ee())}};/**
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
 */var ma=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},th=class{constructor(e,t){this.targetId=e,this.Ge=t}},nh=class{constructor(e,t,n=Ve.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},rh=class{constructor(e){this.targetId=e,this.je=0,this.ze=Mw(),this.He=Ve.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=Ee(),t=Ee(),n=Ee();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:se(38017,{changeType:i})}}),new Tu(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=Mw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,X(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},tu="WatchChangeAggregator",Yf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=at(),this.Et=vl(),this.ht=at(),this.Tt=vl(),this.Pt=new He(me)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:se(56790,{state:e.state})}else z(tu,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Br(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:$m(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new te(Br(i)?be.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,bt.newNoDocument(a,fe.min()))}else X(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}iR?.o((function(h,d,p,E,g){let P={localCacheCount:h,existenceFilterCount:d.count,databaseId:p.database,projectId:p.projectId},F=d.unchangedNames;return F&&(P.bloomFilter={applied:g===0,hashCount:F?.hashCount??0,bitmapLength:F?.bits?.bitmap?.length??0,padding:F?.bits?.padding??0,mightContain:$=>E?.mightContain($)??!1}),P})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=An(n).toUint8Array()}catch(c){if(c instanceof $l)return mn("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Qf(a,s,i)}catch(c){return mn(c instanceof ti?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=Br(o.target)?be.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new te(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,bt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=Ee();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Pa(e,t,this.Pt,this.lt,this.ht,n);return this.lt=at(),this.Et=vl(),this.ht=at(),this.Tt=vl(),this.Pt=new He(me),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void z(tu,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Br(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Br(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):z(tu,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(z(tu,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new rh(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Fe(me),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Fe(me),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||z(tu,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new rh(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function vl(){return new He(te.comparator)}function Mw(){return new He(te.comparator)}var uR={asc:"ASCENDING",desc:"DESCENDING"},cR={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},lR={and:"AND",or:"OR"},Xf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Zf(r,e){return r.useProto3Json||iB(e)?e:{value:e}}function oi(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Qm(r){let e=Er(r);return new Ge(e.seconds,e.nanos)}function ep(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Vl(r,e){return oi(r,e.toTimestamp())}function Ht(r){return X(!!r,49232),fe.fromTimestamp(Qm(r))}function Ym(r,e){return tp(r,e).canonicalString()}function tp(r,e){let t=(function(s){return new be(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function pI(r){let e=be.fromString(r);return X(TI(e),10190,{key:e.toString()}),e}function bu(r,e){return Ym(r.databaseId,e.path)}function ui(r,e){let t=pI(e);if(t.get(1)!==r.databaseId.projectId)throw new W(U.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new W(U.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new te(CI(t))}function gI(r,e){return Ym(r.databaseId,e)}function mI(r){let e=pI(r);return e.length===4?be.emptyPath():CI(e)}function np(r){return new be(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function CI(r){return X(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function Gw(r,e,t){return{name:bu(r,e),fields:t.value.mapValue.fields}}function hR(r,e,t){let n=ui(r,e.name),s=Ht(e.updateTime),i=e.createTime?Ht(e.createTime):fe.min(),a=new Tt({mapValue:{fields:e.fields}}),o=bt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function BR(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:se(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(X(h===void 0||typeof h=="string",58123),Ve.fromBase64String(h||"")):(X(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ve.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?U.UNKNOWN:hI(l.code);return new W(h,l.message||"")})(a);t=new nh(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=ui(r,n.document.name),i=Ht(n.document.updateTime),a=n.document.createTime?Ht(n.document.createTime):fe.min(),o=new Tt({mapValue:{fields:n.document.fields}}),c=bt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new ma(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=ui(r,n.document),i=n.readTime?Ht(n.readTime):fe.min(),a=bt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new ma([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=ui(r,n.document),i=n.removedTargetIds||[];t=new ma([],i,s,null)}else{if(!("filter"in e))return se(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Wf(s,i),o=n.targetId;t=new th(o,a)}}return t}function sh(r,e){let t;if(e instanceof es)t={update:Gw(r,e.key,e.value)};else if(e instanceof _i)t={delete:bu(r,e.key)};else if(e instanceof vn)t={update:Gw(r,e.key,e.data),updateMask:CR(e.fieldMask)};else{if(!(e instanceof Wl))return se(16599,{Lt:e.type});t={verify:bu(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof mi)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Yr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Xr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Zr)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof Ci)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof Ei)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw se(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Vl(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:se(27497)})(r,e.precondition)),t}function rp(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?Ut.updateTime(Ht(i.updateTime)):i.exists!==void 0?Ut.exists(i.exists):Ut.none()})(e.currentDocument):Ut.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)X(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new mi;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new Yr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new Xr(h)}else"increment"in o?c=new Zr(a,o.increment):"minimum"in o?c=new Ci(a,o.minimum):"maximum"in o?c=new Ei(a,o.maximum):se(16584,{proto:o});let l=nt.fromServerFormat(o.fieldPath);return new Ff(l,c)})(r,s)):[];if(e.update){e.update.name;let s=ui(r,e.update.name),i=new Tt({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new nn(l.map(h=>nt.fromServerFormat(h)))})(e.updateMask);return new vn(s,i,a,t,n)}return new es(s,i,t,n)}if(e.delete){let s=ui(r,e.delete);return new _i(s,t)}if(e.verify){let s=ui(r,e.verify);return new Wl(s,t)}return se(1463,{proto:e})}function dR(r,e){return r&&r.length>0?(X(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Ht(s.updateTime):Ht(i);return a.isEqual(fe.min())&&(a=Ht(i)),new Lf(a,s.transformResults||[])})(t,e))):[]}function EI(r,e){return{documents:[gI(r,e.path)]}}function _I(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=gI(r,s);let i=(function(l){if(l.length!==0)return II(Oe.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(p){return{field:la(p.field),direction:pR(p.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=Zf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function yI(r){let e=mI(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){X(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let p=DI(d);return p instanceof Oe&&jm(p)?p.getFilters():[p]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(p=>(function(g){return new yi(ha(g.field),(function(F){switch(F){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(p))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let p;return p=typeof d=="object"?d.value:d,iB(p)?null:p})(t.limit));let c=null;t.startAt&&(c=(function(d){let p=!!d.before,E=d.values||[];return new Dr(E,p)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let p=!d.before,E=d.values||[];return new Dr(E,p)})(t.endAt)),lI(e,s,a,i,o,"F",c,l)}function fR(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return se(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function wI(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function DI(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=ha(t.unaryFilter.field);return Te.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=ha(t.unaryFilter.field);return Te.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=ha(t.unaryFilter.field);return Te.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=ha(t.unaryFilter.field);return Te.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return se(61313);default:return se(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Te.create(ha(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return se(58110);default:return se(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Oe.create(t.compositeFilter.filters.map(n=>DI(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return se(1026)}})(t.compositeFilter.op))})(r):se(30097,{filter:r})}function pR(r){return uR[r]}function gR(r){return cR[r]}function mR(r){return lR[r]}function la(r){return{fieldPath:r.canonicalString()}}function ha(r){return nt.fromServerFormat(r.fieldPath)}function II(r){return r instanceof Te?(function(t){if(t.op==="=="){if(_t(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NAN"}};if(rn(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(_t(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NOT_NAN"}};if(rn(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:la(t.field),op:gR(t.op),value:t.value}}})(r):r instanceof Oe?(function(t){let n=t.getFilters().map(s=>II(s));return n.length===1?n[0]:{compositeFilter:{op:mR(t.op),filters:n}}})(r):se(54877,{filter:r})}function CR(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function TI(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function bI(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Au(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function ih(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hB(r){return new Xf(r,!0)}/**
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
 */var Na=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Oa=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new W(U.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Ve.fromBase64String(e),t)}catch(n){throw new W(U.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Ve.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(ec(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Jn._jsonSchemaVersion="firestore/bytes/1.0",Jn._jsonSchema={type:Ze("string",Jn._jsonSchemaVersion),bytes:Ze("string"),subtype:{...Ze("number"),optional:!0}};/**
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
 */var ka=class{constructor(e){this.stringValue=e,this.value=Le.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zt=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new W(U.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new nt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function AI(){return new zt(Un)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xa=class{constructor(e){this._methodName=e}};/**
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
 */var pr=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new W(U.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new W(U.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(ec(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};pr._jsonSchemaVersion="firestore/geoPoint/1.0",pr._jsonSchema={type:Ze("string",pr._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Ii=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Ii.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var Ti=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};Ti.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var mt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};mt.UNAUTHENTICATED=new mt(null),mt.GOOGLE_CREDENTIALS=new mt("google-credentials-uid"),mt.FIRST_PARTY=new mt("first-party-uid"),mt.MOCK_USER=new mt("mock-user");/**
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
 */var an=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var sp=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ah=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(mt.UNAUTHENTICATED))}shutdown(){}};var oh=class{constructor(e){this.Qt=e,this.currentUser=mt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){X(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new an;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new an,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new an)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(X(typeof n.accessToken=="string",31837,{Gt:n}),new sp(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return X(e===null||typeof e=="string",2055,{jt:e}),new mt(e)}},ip=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=mt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},ap=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new ip(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(mt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},uh=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},ch=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Zt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){X(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return z("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,z("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new uh(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(X(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new uh(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function vI(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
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
 */var op=class{nn(e){}shutdown(){}};/**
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
 */var Uw="ConnectivityMonitor",lh=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){z(Uw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){z(Uw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Sl=null;function up(){return Sl===null?Sl=(function(){return 268435456+Math.round(2147483648*Math.random())})():Sl++,"0x"+Sl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wf="RestConnection",ER={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},cp=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Jl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=up(),o=this.An(e,t.toUriEncodedString());z(wf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=Ss(l);return this.dn(e,o,c,n,h).then(d=>(z(wf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw mn(wf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Qa})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=ER[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var lp=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var Pt="WebChannelConnection",nu=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},hh=class r extends cp{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=sf();nu(e,rf.STAT_EVENT,t=>{t.stat===ml.PROXY?z(Pt,"STAT_EVENT: detected buffering proxy"):t.stat===ml.NOPROXY&&z(Pt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=up();return new Promise((o,c)=>{let l=new tf;l.setWithCredentials(!0),l.listenOnce(nf.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Wo.NO_ERROR:let d=l.getResponseJson();z(Pt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case Wo.TIMEOUT:z(Pt,`RPC '${e}' ${a} timed out`),c(new W(U.DEADLINE_EXCEEDED,"Request time out"));break;case Wo.HTTP_ERROR:let p=l.getStatus();if(z(Pt,`RPC '${e}' ${a} failed with status:`,p,"response text:",l.getResponseText()),p>0){let E=l.getResponseJson();Array.isArray(E)&&(E=E[0]);let g=E?.error;if(g&&g.status&&g.message){let P=(function($){let ee=$.toLowerCase().replace(/_/g,"-");return Object.values(U).indexOf(ee)>=0?ee:U.UNKNOWN})(g.status);c(new W(P,g.message))}else c(new W(U.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new W(U.UNAVAILABLE,"Connection failed."));break;default:se(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{z(Pt,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);z(Pt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=up(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");z(Pt,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,p=!1,E=new lp({mn:g=>{p?z(Pt,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||(z(Pt,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),z(Pt,`RPC '${e}' stream ${s} sending:`,g),h.send(g))},pn:()=>h.close()});return nu(h,Yi.EventType.OPEN,()=>{p||(z(Pt,`RPC '${e}' stream ${s} transport opened.`),E.Dn())}),nu(h,Yi.EventType.CLOSE,()=>{p||(p=!0,z(Pt,`RPC '${e}' stream ${s} transport closed`),E.Fn(),this.qn(h))}),nu(h,Yi.EventType.ERROR,g=>{p||(p=!0,mn(Pt,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),E.Fn(new W(U.UNAVAILABLE,"The operation could not be completed")))}),nu(h,Yi.EventType.MESSAGE,g=>{if(!p){let P=g.data[0];X(!!P,16349);let F=P,$=F?.error||F[0]?.error;if($){z(Pt,`RPC '${e}' stream ${s} received error:`,$);let ee=$.status,Q=(function(he){let T=et[he];if(T!==void 0)return hI(T)})(ee),ie=$.message;ee==="NOT_FOUND"&&ie.includes("database")&&ie.includes("does not exist")&&ie.includes(this.databaseId.database)&&mn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Q===void 0&&(Q=U.INTERNAL,ie="Unknown error status: "+ee+" with message "+$.message),p=!0,E.Fn(new W(Q,ie)),h.close()}else z(Pt,`RPC '${e}' stream ${s} received:`,P),E.On(P)}}),r.Nn(),setTimeout(()=>{E.Cn()},0),E}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return af()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _R(r){return new hh(r)}hh.Bn=!1;var Bh=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&z("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var Hw="PersistentStream",dh=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Bh(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===U.RESOURCE_EXHAUSTED?(Xe(t.toString()),Xe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===U.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new W(U.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return z(Hw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(z(Hw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},hp=class extends dh{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=BR(this.serializer,e),n=(function(i){if(!("targetChange"in i))return fe.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?fe.min():a.readTime?Ht(a.readTime):fe.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=np(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=Br(c)?{pipelineQuery:wI(i,c)}:$m(c)?{documents:EI(i,c)}:{query:_I(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=ep(i,a.resumeToken);let l=Zf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(fe.min())>0){o.readTime=oi(i,a.snapshotVersion.toTimestamp());let l=Zf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=fR(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=np(this.serializer),t.removeTarget=e,this.Pr(t)}},Bp=class extends dh{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return X(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,X(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){X(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=dR(e.writeResults,e.commitTime),n=Ht(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=np(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>sh(this.serializer,n))};this.Pr(t)}};/**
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
 */var dp=class{},fp=class extends dp{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new W(U.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,tp(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new W(U.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,tp(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===U.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new W(U.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function yR(r,e,t,n){return new fp(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wR="ComponentProvider",jw=new Map;function DR(r,e,t,n,s){return new Pf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,vI(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var qw={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},SI=41943040,$t=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};$t.DEFAULT_COLLECTION_PERCENTILE=10,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,$t.DEFAULT=new $t(SI,$t.DEFAULT_COLLECTION_PERCENTILE,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),$t.DISABLED=new $t(-1,0,0);/**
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
 */var Nt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Nt.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",fh=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function ps(r){if(r.code!==U.FAILED_PRECONDITION||r.message!==RI)throw r;z("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var x=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&se(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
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
 */var tn="SimpleDb",ph=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new ci(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new an,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new ci(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=Xm(n.target.error);this.$r.reject(new ci(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(z(tn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new gp(t)}},ts=class r{static delete(e){return z(tn,"Removing database:",e),Qs(ZB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Nc())return!1;if(r.Qr())return!0;let e=Qe(),t=r.qr(e),n=0<t&&t<10,s=PI(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(Qe())===12.2&&Xe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(z(tn,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new ci(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new W(U.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new W(U.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new ci(e,a))},s.onupgradeneeded=i=>{z(tn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{z(tn,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=ph.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),x.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(z(tn,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function PI(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var pp=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return Qs(this.Yr.delete())}},ci=class extends W{constructor(e,t){super(U.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function gs(r){return r.name==="IndexedDbTransactionError"}var gp=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(z(tn,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(z(tn,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Qs(n)}add(e){return z(tn,"ADD",this.store.name,e,e),Qs(this.store.add(e))}get(e){return Qs(this.store.get(e)).next(t=>(t===void 0&&(t=null),z(tn,"GET",this.store.name,e,t),t))}delete(e){return z(tn,"DELETE",this.store.name,e),Qs(this.store.delete(e))}count(){return z(tn,"COUNT",this.store.name),Qs(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new x((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new x((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){z(tn,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new x((n,s)=>{t.onerror=i=>{let a=Xm(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new x((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new pp(o),l=t(o.primaryKey,o.value,c);if(l instanceof x){let h=l.catch(d=>(c.done(),x.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>x.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Qs(r){return new x((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=Xm(n.target.error);t(s)}})}var Kw=!1;function Xm(r){let e=ts.qr(Qe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new W("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Kw||(Kw=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $w="LruGarbageCollector",NI=1048576;function Jw([r,e],[t,n]){let s=me(r,t);return s===0?me(e,n):s}var mp=class{constructor(e){this.ui=e,this.buffer=new Fe(Jw),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();Jw(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},gh=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){z($w,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){gs(t)?z($w,"Ignoring IndexedDB error during garbage collection: ",t):await ps(t)}await this.Ti(3e5)})}},Cp=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return x.resolve(Nt.Lr);let n=new mp(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(z("LruGarbageCollector","Garbage collection skipped; disabled"),x.resolve(qw)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),qw):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),ua()<=Ie.DEBUG&&z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),x.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function OI(r,e){return new Cp(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var IR="firestore.googleapis.com",zw=!0,mh=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new W(U.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=IR,this.ssl=zw}else this.host=e.host,this.ssl=e.ssl??zw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=SI;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<NI)throw new W(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(PD("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=vI(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new W(U.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new W(U.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},Zm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new mh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new W(U.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new W(U.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new mh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new ah;switch(n.type){case"firstParty":return new ap(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new W(U.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=jw.get(t);n&&(z(wR,"Removing Datastore"),jw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},rt=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new gr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ec(t,r._jsonSchema))return new r(e,n||null,new te(be.fromString(t.referencePath)))}};rt._jsonSchemaVersion="firestore/documentReference/1.0",rt._jsonSchema={type:Ze("string",rt._jsonSchemaVersion),referencePath:Ze("string")};var gr=class r extends ns{constructor(e,t,n){super(e,t,Ya(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new rt(this.firestore,null,new te(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function ms(r,e,...t){if(r=$e(r),RD("collection","path",e),r instanceof Zm){let n=be.fromString(e,...t);return mw(n),new gr(r,null,n)}{if(!(r instanceof rt||r instanceof gr))throw new W(U.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return mw(n),new gr(r.firestore,null,n)}}function Wt(r,e,...t){if(r=$e(r),arguments.length===1&&(e=Ca.newId()),RD("doc","path",e),r instanceof Zm){let n=be.fromString(e,...t);return gw(n),new rt(r,null,new te(n))}{if(!(r instanceof rt||r instanceof gr))throw new W(U.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return gw(n),new rt(r.firestore,r instanceof gr?r.converter:null,new te(n))}}/**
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
 */var La=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var on=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ec(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new W(U.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};on._jsonSchemaVersion="firestore/vectorValue/1.0",on._jsonSchema={type:Ze("string",on._jsonSchemaVersion),vectorValues:Ze("object")};/**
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
 */var TR=/^__.*__$/,Ep=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new vn(e,this.data,this.fieldMask,t,this.fieldTransforms):new es(e,this.data,t,this.fieldTransforms)}},Ch=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new vn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function kI(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw se(40011,{dataSource:r})}}var _p=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Eh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(kI(this.dataSource)&&TR.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},yp=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||hB(e)}createContext(e,t,n,s=!1){return new _p({dataSource:e,methodName:t,targetDoc:n,path:nt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function BB(r){let e=r._freezeSettings(),t=hB(r._databaseId);return new yp(r._databaseId,!!e.ignoreUndefinedProperties,t)}function eC(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);tC("Data must be an object, but it was:",a,n);let o=VI(n,a),c,l;if(i.merge)c=new nn(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let p=Ir(e,d,t);if(!a.contains(p))throw new W(U.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);UI(h,p)||h.push(p)}c=new nn(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new Ep(new Tt(o),c,l)}var vu=class r extends xa{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function xI(r,e,t,n){let s=r.createContext(1,e,t);tC("Data must be an object, but it was:",s,n);let i=[],a=Tt.empty();ds(n,(c,l)=>{let h=nC(e,c,t);l=$e(l);let d=s.childContextForFieldPath(h);if(l instanceof vu)i.push(h);else{let p=rs(l,d);p!=null&&(i.push(h),a.set(h,p))}});let o=new nn(i);return new Ch(a,o,s.fieldTransforms)}function FI(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[Ir(e,n,t)],c=[s];if(i.length%2!=0)throw new W(U.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)o.push(Ir(e,i[p])),c.push(i[p+1]);let l=[],h=Tt.empty();for(let p=o.length-1;p>=0;--p)if(!UI(l,o[p])){let E=o[p],g=c[p];g=$e(g);let P=a.childContextForFieldPath(E);if(g instanceof vu)l.push(E);else{let F=rs(g,P);F!=null&&(l.push(E),h.set(E,F))}}let d=new nn(l);return new Ch(h,d,a.fieldTransforms)}function LI(r,e,t,n=!1){return rs(t,r.createContext(n?4:3,e))}function rs(r,e,t){if(GI(r=$e(r)))return tC("Unsupported field value:",e,r),VI(r,e);if(r instanceof xa)return(function(s,i){if(!kI(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=rs(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=$e(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return uB(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Ge.fromDate(s);return{timestampValue:oi(i.serializer,o)}}if(s instanceof Ge){let o=new Ge(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:oi(i.serializer,o)}}if(MI(s)){let o=Ge.fromInstant(s),c=new Ge(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:oi(i.serializer,c)}}if(s instanceof pr)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Jn)return s.subtype===0?{bytesValue:ep(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Ia]:{bytesValue:ep(c,Ve.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof rt){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Ym(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof on)return(function(c,l){let h=c instanceof on?c.toArray():c;return{mapValue:{fields:{[aB]:{stringValue:oB},[fi]:{arrayValue:{values:h.map(p=>{if(typeof p!="number")throw l.createError("VectorValues must only contain numeric values.");return Hm(l.serializer,p)})}}}}}})(s,i);if(s instanceof La)return(function(c){return{mapValue:{fields:{[Hn]:{mapValue:{fields:{[wa]:{stringValue:c.pattern},[Da]:{stringValue:c.options}}}}}}}})(s);if(s instanceof Na)return(function(c){return{mapValue:{fields:{[pi]:{stringValue:c.value}}}}})(s);if(s instanceof Fa)return(function(c){return{mapValue:{fields:{[fs]:pa(c.value)}}}})(s);if(s instanceof ka)return(function(c){return{mapValue:{fields:{[_r]:{stringValue:c.stringValue}}}}})(s);if(s instanceof Oa)return(function(c){return{mapValue:{fields:{[fr]:{mapValue:{fields:{[Eu]:pa(c.seconds),[_u]:pa(c.increment)}}}}}}})(s);if(s instanceof Ti)return(function(){return{mapValue:{fields:{[Mm]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Ii)return(function(){return{mapValue:{fields:{[nc]:{nullValue:"NULL_VALUE"}}}}})();if(bI(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Zu(s)}`)})(r,e)}function VI(r,e){let t={};return SD(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ds(r,(n,s)=>{let i=rs(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function MI(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function GI(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Ge||r instanceof pr||r instanceof Jn||r instanceof rt||r instanceof xa||r instanceof on||r instanceof Ti||r instanceof Ii||r instanceof Fa||r instanceof ka||r instanceof La||r instanceof Na||r instanceof Oa||MI(r)||bI(r))}function tC(r,e,t){if(!GI(t)||!Xu(t)){let n=Zu(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Ir(r,e,t){if((e=$e(e))instanceof zt)return e._internalPath;if(typeof e=="string")return nC(r,e);throw Eh("Field path arguments must be of type string or ",r,!1,void 0,t)}var bR=new RegExp("[~\\*/\\[\\]]");function nC(r,e,t){if(e.search(bR)>=0)throw Eh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new zt(...e.split("."))._internalPath}catch{throw Eh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Eh(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new W(U.INVALID_ARGUMENT,o+r+c)}function UI(r,e){return r.some(t=>t.isEqual(e))}function HI(r){return typeof r._readUserData=="function"}/**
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
 */var xt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Tt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&Xu(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=rs(a,t)??void 0),o&&n.set(nt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(vD(n,(a,o)=>[nt.fromServerFormat(o),a!==void 0?rs(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function AR(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Xu(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function dB(){return new vu("deleteField")}function jI(r){return new on(r)}/**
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
 */function Z(r){let e;return r instanceof zn?r:(e=Xu(r)?SR(r):r instanceof Array?RR(r):qI(r,void 0),e)}function Df(r){if(r instanceof zn)return r;if(r instanceof on)return Su(r);if(Array.isArray(r))return Su(jI(r));throw new Error("Unsupported value: "+typeof r)}function fB(r){return VD(r)?Ml(r):Z(r)}var zn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new H("add",[this,Z(e)],"add")}asBoolean(){if(this instanceof ss)return this;if(this instanceof bi)return new yh(this);if(this instanceof Tr)return new Ip(this);if(this instanceof H)return new _h(this);throw new W("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new H("subtract",[this,Z(e)],"subtract")}multiply(e){return new H("multiply",[this,Z(e)],"multiply")}divide(e){return new H("divide",[this,Z(e)],"divide")}mod(e){return new H("mod",[this,Z(e)],"mod")}equal(e){return new H("equal",[this,Z(e)],"equal").asBoolean()}notEqual(e){return new H("not_equal",[this,Z(e)],"notEqual").asBoolean()}lessThan(e){return new H("less_than",[this,Z(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new H("less_than_or_equal",[this,Z(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new H("greater_than",[this,Z(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new H("greater_than_or_equal",[this,Z(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>Z(s));return new H("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new H("array_contains",[this,Z(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ni(e.map(Z),"arrayContainsAll"):e;return new H("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ni(e.map(Z),"arrayContainsAny"):e;return new H("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new H("array_reverse",[this])}arrayLength(){return new H("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ni(e.map(Z),"equalAny"):e;return new H("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ni(e.map(Z),"notEqualAny"):e;return new H("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new H("exists",[this],"exists").asBoolean()}charLength(){return new H("char_length",[this],"charLength")}like(e){return new H("like",[this,Z(e)],"like").asBoolean()}regexContains(e){return new H("regex_contains",[this,Z(e)],"regexContains").asBoolean()}regexFind(e){return new H("regex_find",[this,Z(e)],"regexFind")}regexFindAll(e){return new H("regex_find_all",[this,Z(e)],"regexFindAll")}regexMatch(e){return new H("regex_match",[this,Z(e)],"regexMatch").asBoolean()}stringContains(e){return new H("string_contains",[this,Z(e)],"stringContains").asBoolean()}startsWith(e){return new H("starts_with",[this,Z(e)],"startsWith").asBoolean()}endsWith(e){return new H("ends_with",[this,Z(e)],"endsWith").asBoolean()}toLower(){return new H("to_lower",[this],"toLower")}toUpper(){return new H("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(Z(e)),new H("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(Z(e)),new H("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(Z(e)),new H("rtrim",t,"rtrim")}type(){return new H("type",[this])}isType(e){return new H("is_type",[this,Su(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(Z);return new H("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new H("string_index_of",[this,Z(e)],"stringIndexOf")}stringRepeat(e){return new H("string_repeat",[this,Z(e)],"stringRepeat")}stringReplaceAll(e,t){return new H("string_replace_all",[this,Z(e),Z(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new H("string_replace_one",[this,Z(e),Z(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(Z);return new H("concat",[this,...n],"concat")}reverse(){return new H("reverse",[this],"reverse")}arrayFilter(e,t){return new H("array_filter",[this,Z(e),t],"arrayFilter")}arrayTransform(e,t){return new H("array_transform",[this,Z(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new H("array_transform",[this,Z(e),Z(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,Z(e)];return t!==void 0&&n.push(Z(t)),new H("array_slice",n,"arraySlice")}arrayFirst(){return new H("array_first",[this],"arrayFirst")}arrayFirstN(e){return new H("array_first_n",[this,Z(e)],"arrayFirstN")}arrayLast(){return new H("array_last",[this],"arrayLast")}arrayLastN(e){return new H("array_last_n",[this,Z(e)],"arrayLastN")}arrayMaximum(){return new H("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new H("maximum_n",[this,Z(e)],"arrayMaximumN")}arrayMinimum(){return new H("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new H("minimum_n",[this,Z(e)],"arrayMinimumN")}arrayIndexOf(e){return new H("array_index_of",[this,Z(e),Z("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new H("array_index_of",[this,Z(e),Z("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new H("array_index_of_all",[this,Z(e)],"arrayIndexOfAll")}byteLength(){return new H("byte_length",[this],"byteLength")}ceil(){return new H("ceil",[this])}floor(){return new H("floor",[this])}abs(){return new H("abs",[this])}exp(){return new H("exp",[this])}mapGet(e){return new H("map_get",[this,Su(e)],"mapGet")}mapSet(e,t,...n){let s=[this,Z(e),Z(t),...n.map(Z)];return new H("map_set",s,"mapSet")}mapKeys(){return new H("map_keys",[this],"mapKeys")}mapValues(){return new H("map_values",[this],"mapValues")}mapEntries(){return new H("map_entries",[this],"mapEntries")}getField(e){return new H("get_field",[this,Z(e)],"get_field")}count(){return en._create("count",[this],"count")}sum(){return en._create("sum",[this],"sum")}average(){return en._create("average",[this],"average")}minimum(){return en._create("minimum",[this],"minimum")}maximum(){return en._create("maximum",[this],"maximum")}first(){return en._create("first",[this],"first")}last(){return en._create("last",[this],"last")}arrayAgg(){return en._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return en._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return en._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new H("maximum",[this,...n.map(Z)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new H("minimum",[this,...n.map(Z)],"minimum")}vectorLength(){return new H("vector_length",[this],"vectorLength")}cosineDistance(e){return new H("cosine_distance",[this,Df(e)],"cosineDistance")}dotProduct(e){return new H("dot_product",[this,Df(e)],"dotProduct")}euclideanDistance(e){return new H("euclidean_distance",[this,Df(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new H("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new H("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new H("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new H("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new H("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new H("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new H("timestamp_add",[this,Z(e),Z(t)],"timestampAdd")}timestampSubtract(e,t){return new H("timestamp_subtract",[this,Z(e),Z(t)],"timestampSubtract")}timestampDiff(e,t){return new H("timestamp_diff",[this,fB(e),Z(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new H("timestamp_extract",n,"timestampExtract")}documentId(){return new H("document_id",[this],"documentId")}parent(){return new H("parent",[this],"parent")}substring(e,t){let n=Z(e);return new H("substring",t===void 0?[this,n]:[this,n,Z(t)],"substring")}arrayGet(e){return new H("array_get",[this,Z(e)],"arrayGet")}isError(){return new H("is_error",[this],"isError").asBoolean()}ifError(e){let t=new H("if_error",[this,Z(e)],"ifError");return e instanceof ss?t.asBoolean():t}isAbsent(){return new H("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new H("map_remove",[this,Z(e)],"mapRemove")}mapMerge(e,...t){let n=Z(e),s=t.map(Z);return new H("map_merge",[this,n,...s],"mapMerge")}pow(e){return new H("pow",[this,Z(e)])}trunc(e){return e===void 0?new H("trunc",[this]):new H("trunc",[this,Z(e)],"trunc")}round(e){return e===void 0?new H("round",[this]):new H("round",[this,Z(e)],"round")}collectionId(){return new H("collection_id",[this])}length(){return new H("length",[this])}ln(){return new H("ln",[this])}sqrt(){return new H("sqrt",[this])}stringReverse(){return new H("string_reverse",[this])}ifAbsent(e){return new H("if_absent",[this,Z(e)],"ifAbsent")}ifNull(e){return new H("if_null",[this,Z(e)],"ifNull")}coalesce(e,...t){return new H("coalesce",[this,Z(e),...t.map(Z)],"coalesce")}join(e){return new H("join",[this,Z(e)],"join")}log10(){return new H("log10",[this])}arraySum(){return new H("sum",[this])}split(e){return new H("split",[this,Z(e)])}timestampTruncate(e,t){let n=[this,Z(e)];return t&&n.push(Z(t)),new H("timestamp_trunc",n)}ascending(){return PR(this)}descending(){return NR(this)}as(e){return new Dp(this,e,"as")}},en=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new wp(this,e,"as")}over(e){return new bp(this.name,this.params,new Tp(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},wp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},Dp=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ni=class extends zn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Tr=class extends zn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new H("geo_distance",[this,Z(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function Ml(r){return vR(r,"field")}function vR(r,e){return new Tr(typeof r=="string"?Un===r?AI()._internalPath:Ir("field",r):r._internalPath,e)}var bi=class r extends zn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return X(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,AR(this._protoValue)||(this._protoValue=rs(this.value,e))}};function Su(r,e){return qI(r,"constant")}function qI(r,e){let t=new bi(r,e);return typeof r=="boolean"?new yh(t):t}var H=class extends zn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new xt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},ss=class r extends zn{get _methodName(){return this._expr._methodName}countIf(){return en._create("count_if",[this],"countIf")}not(){return new H("not",[this],"not").asBoolean()}conditional(e,t){return new H("conditional",[this,e,t],"conditional")}ifError(e){let t=Z(e),n=new H("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},_h=class extends ss{constructor(e){super(),this._expr=e,this.expressionType="Function"}},yh=class extends ss{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},Ip=class extends ss{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function SR(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Su(n)),t.push(Z(s))}return new H("map",t,"map")}function RR(r){return(function(t,n){return new H("array",t.map(s=>Z(s)),n)})(r,"array")}function PR(r){return new Ru(fB(r),"ascending","ascending")}function NR(r){return new Ru(fB(r),"descending","descending")}var Ru=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:ih(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function If(r){return r instanceof zn}var Tp=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(fB),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(If(t.preceding)&&t.preceding._readUserData(e),If(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=ih(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return uB(e,t);if(VD(t))return ih(t);if(If(t))return t._toProto(e);throw new W("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},bp=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Ap(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Ap=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var jt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},wh=class extends jt{get _name(){return"add_fields"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Au(e,this.fields)]}}_readUserData(e){super._readUserData(e),is(this.fields,e)}};var Dh=class extends jt{get _name(){return"aggregate"}get _optionsUtil(){return new xt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Au(e,this.accumulators),Au(e,this.groups)]}}_readUserData(e){super._readUserData(e),is(this.groups,e),is(this.accumulators,e)}},Ih=class extends jt{get _name(){return"distinct"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Au(e,this.groups)]}}_readUserData(e){super._readUserData(e),is(this.groups,e)}},Ai=class extends jt{get _name(){return"collection"}get _optionsUtil(){return new xt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=OR(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},vi=class extends jt{get _name(){return"collection_group"}get _optionsUtil(){return new xt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Va=class extends jt{get _name(){return"database"}get _optionsUtil(){return new xt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ma=class extends jt{get _name(){return"documents"}get _optionsUtil(){return new xt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new W(U.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new W(U.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Si=class extends jt{get _name(){return"where"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),is(this.condition,e)}};var Wn=class extends jt{get _name(){return"limit"}get _optionsUtil(){return new xt({})}constructor(e,t){X(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[uB(e,this.limit)]}}},Th=class extends jt{get _name(){return"offset"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[uB(e,this.offset)]}}},vp=class extends jt{get _name(){return"select"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Au(e,this.selections)]}}_readUserData(e){super._readUserData(e),is(this.selections,e)}},gn=class extends jt{get _name(){return"sort"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),is(this.orderings,e)}};var Sp=class r extends jt{get _name(){return"replace_with"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),ih(r.Si)]}}_readUserData(e){super._readUserData(e),is(this.map,e)}};Sp.Si="full_replace";function OR(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function is(r,e){return HI(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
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
 */var Rp=class r{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Fi(e,t){let n=this.userDataReader.createContext(3,e);return HI(t)?t._readUserData(n):Array.isArray(t)?t.forEach(s=>s._readUserData(n)):t.forEach(s=>s._readUserData(n)),t}where(e){let t=this.stages.map(n=>n);return this.Fi("where",e),t.push(new Si(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(n=>n);return t.push(new Wn(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let n=this.stages.map(s=>s);return"orderings"in e?n.push(new gn(this.Fi("sort",e.orderings),{})):n.push(new gn(this.Fi("sort",[e,...t]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var Ct=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return sc(this)}getPipelineCollectionGroup(){return rC(this)}getPipelineCollectionId(){return KI(this)}getPipelineDocuments(){return bh(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==Ih.name&&s._name!==Dh.name||(n="keyless"),s._name===vp.name&&n==="exact"&&(n="augmented"),s._name===wh.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return mr(this)}};function mr(r){let e=r.stages[0];return e instanceof Ai||e instanceof vi||e instanceof Va||e instanceof Ma?e._name:"unknown"}function sc(r){if(mr(r)==="collection")return r.stages[0].gi}function rC(r){if(mr(r)==="collection_group")return r.stages[0].collectionId}function KI(r){switch(mr(r)){case"collection":return be.fromString(sc(r)).lastSegment();case"collection_group":return rC(r);default:return}}function bh(r){if(mr(r)==="documents")return r.stages[0].yi}var R=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",yr)}static newValue(e){return rn(e)?new r("NULL",yr):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):jn(e)?new r("INT",e):qn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Qr(e)?new r("ARRAY",e):kf(e)?new r("VECTOR",e):ii(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Bu(r){if(!r.Li())return r.value}function $I(r){return r instanceof ss?r._expr:r}function ge(r){if((r=$I(r))instanceof Tr)return new Pp(r);if(r instanceof bi)return new Np(r);if(r instanceof ni)return new Op(r);if(r instanceof H){if(r.name==="add")return new kp(r);if(r.name==="subtract")return new xp(r);if(r.name==="multiply")return new Fp(r);if(r.name==="divide")return new Lp(r);if(r.name==="mod")return new Vp(r);if(r.name==="and")return new Mp(r);if(r.name==="equal")return new Xp(r);if(r.name==="not_equal")return new Zp(r);if(r.name==="less_than")return new eg(r);if(r.name==="less_than_or_equal")return new tg(r);if(r.name==="greater_than")return new ng(r);if(r.name==="greater_than_or_equal")return new rg(r);if(r.name==="array_concat")return new sg(r);if(r.name==="array_reverse")return new ig(r);if(r.name==="array_contains")return new ag(r);if(r.name==="array_contains_all")return new og(r);if(r.name==="array_contains_any")return new ug(r);if(r.name==="array_length")return new cg(r);if(r.name==="array_element")return new lg(r);if(r.name==="equal_any")return new Ah(r);if(r.name==="not_equal_any")return new Hp(r);if(r.name==="is_nan")return new jp(r);if(r.name==="is_not_nan")return new qp(r);if(r.name==="is_null")return new Kp(r);if(r.name==="is_not_null")return new $p(r);if(r.name==="is_error")return new Jp(r);if(r.name==="exists")return new zp(r);if(r.name==="not")return new Ga(r);if(r.name==="or")return new Gp(r);if(r.name==="xor")return new Up(r);if(r.name==="conditional")return new Wp(r);if(r.name==="maximum")return new Qp(r);if(r.name==="minimum")return new Yp(r);if(r.name==="reverse")return new hg(r);if(r.name==="replace_first")return new Bg(r);if(r.name==="replace_all")return new dg(r);if(r.name==="char_length")return new fg(r);if(r.name==="byte_length")return new pg(r);if(r.name==="like")return new gg(r);if(r.name==="regex_contains")return new mg(r);if(r.name==="regex_match")return new Cg(r);if(r.name==="string_contains")return new Eg(r);if(r.name==="starts_with")return new _g(r);if(r.name==="ends_with")return new yg(r);if(r.name==="to_lower")return new wg(r);if(r.name==="to_upper")return new Dg(r);if(r.name==="trim")return new Ig(r);if(r.name==="string_concat")return new Tg(r);if(r.name==="map_get")return new bg(r);if(r.name==="cosine_distance")return new Ag(r);if(r.name==="dot_product")return new vg(r);if(r.name==="euclidean_distance")return new Sg(r);if(r.name==="vector_length")return new Rg(r);if(r.name==="unix_micros_to_timestamp")return new Pg(r);if(r.name==="timestamp_to_unix_micros")return new kg(r);if(r.name==="unix_millis_to_timestamp")return new Ng(r);if(r.name==="timestamp_to_unix_millis")return new xg(r);if(r.name==="unix_seconds_to_timestamp")return new Og(r);if(r.name==="timestamp_to_unix_seconds")return new Fg(r);if(r.name==="timestamp_add")return new Lg(r);if(r.name==="timestamp_subtract")return new Vg(r)}throw new Error(`Unknown Expr : ${r}`)}var Pp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Un)return R.newValue({referenceValue:bu(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return R.newValue({timestampValue:Vl(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return R.newValue({timestampValue:Vl(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?sB(n)?R.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Vl(i.serializer,fe.fromTimestamp(_a(a)))};if(i.serverTimestampBehavior==="previous"){let o=tc(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):R.newValue(n):R.Ni()}},Np=class{constructor(e){this.expr=e}evaluate(e,t){return R.newValue(this.expr._getValue())}},Op=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ge(s).evaluate(e,t));return n.some(s=>s.Li())?R.Mi():R.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function At(r){return qn(r)?Number(r.doubleValue):Number(r.integerValue)}function Qn(r){return BigInt(r.integerValue)}var kR=BigInt("0x7fffffffffffffff"),xR=-BigInt("0x8000000000000000"),Ri=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length>=2,24778);let n=ge(this.expr.params[0]).evaluate(e,t),s=ge(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=ge(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return R.Mi();if(e.$i()||t.$i())return R.Bi();let n=e.value,s=t.value;if(!qn(n)&&!jn(n)||!qn(s)&&!jn(s))return R.Mi();if(qn(n)||qn(s)){let i=this.ki(n,s);return i?R.newValue(i):R.Mi()}if(jn(n)&&jn(s)){let i=this.Qi(n,s);return i===void 0?R.Mi():typeof i=="number"?R.newValue({doubleValue:i}):i<xR||i>kR?R.Mi():R.newValue({integerValue:`${i}`})}return R.Mi()}};function br(r,e){return st(r)!==st(e)?"TYPE_MISMATCH":_t(r)||_t(e)?"NOT_EQ":rn(r)&&rn(e)?"EQ":rn(r)||rn(e)?"NULL":Qr(r)&&Qr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(br(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:se(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):kf(r)&&kf(e)||ii(r)&&ii(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(di(i)!==di(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(br(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Cn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var kp=class extends Ri{Qi(e,t){return Qn(e)+Qn(t)}ki(e,t){return{doubleValue:At(e)+At(t)}}},xp=class extends Ri{constructor(e){super(e),this.expr=e}Qi(e,t){return Qn(e)-Qn(t)}ki(e,t){return{doubleValue:At(e)-At(t)}}},Fp=class extends Ri{constructor(e){super(e),this.expr=e}Qi(e,t){return Qn(e)*Qn(t)}ki(e,t){return{doubleValue:At(e)*At(t)}}},Lp=class extends Ri{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Qn(t);if(n!==BigInt(0))return Qn(e)/n}ki(e,t){let n=At(t);return n===0?{doubleValue:ya(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:At(e)/n}}},Vp=class extends Ri{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Qn(t);if(n!==BigInt(0))return Qn(e)%n}ki(e,t){let n=At(t);if(n!==0)return{doubleValue:At(e)%n}}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return R.newValue(Et);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(Jt)}},Ga=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,9634);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return R.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return R.Bi();default:return R.Mi()}}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return R.newValue(Jt);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(Et)}},Up=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ge(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return R.Mi()}}return s?R.Bi():R.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Ah=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,55094);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();for(let a of i.value?.arrayValue?.values??[])switch(rn(s.value)&&rn(a)?"EQ":br(s.value,a)){case"EQ":return R.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:se(44608,{value:s.value,candidate:a})}return n?R.Bi():R.newValue(Et)}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){return new Ga(new H("not",[new H("equal_any",this.expr.params)])).evaluate(e,t)}},jp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,23322);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return R.newValue(Et);case"DOUBLE":return R.newValue({booleanValue:isNaN(At(n.value))});case"NULL":return R.Bi();default:return R.Mi()}}},qp=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,50406),new Ga(new H("not",[new H("is_nan",this.expr.params)])).evaluate(e,t)}},Kp=class{constructor(e){this.expr=e}evaluate(e,t){switch(X(this.expr.params.length===1,23123),ge(this.expr.params[0]).evaluate(e,t).type){case"NULL":return R.newValue(Jt);case"UNSET":case"ERROR":return R.Mi();default:return R.newValue(Et)}}},$p=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,23167),new Ga(new H("not",[new H("is_null",this.expr.params)])).evaluate(e,t)}},Jp=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===1,5228),ge(this.expr.params[0]).evaluate(e,t).type==="ERROR"?R.newValue(Jt):R.newValue(Et)}},zp=class{constructor(e){this.expr=e}evaluate(e,t){switch(X(this.expr.params.length===1,6877),ge(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return R.Mi();case"UNSET":return R.newValue(Et);default:return R.newValue(Jt)}}},Wp=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===3,11706);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ge(this.expr.params[1]).evaluate(e,t):ge(this.expr.params[2]).evaluate(e,t);case"NULL":return ge(this.expr.params[2]).evaluate(e,t);default:return R.Mi()}}},Qp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ge(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||kt(i.value,s.value)>0?i:s}return s===void 0?R.Bi():s}},Yp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ge(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||kt(i.value,s.value)<0?i:s}return s===void 0?R.Bi():s}},as=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return R.Mi()}let s=ge(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return R.Mi()}return this.Wi(n,s)}},Xp=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return R.newValue(Jt);if(e.$i()||t.$i()||_t(e.value)||_t(t.value)||st(e.value)!==st(t.value))return R.newValue(Et);switch(br(e.value,t.value)){case"EQ":return R.newValue(Jt);case"NOT_EQ":return R.newValue(Et);case"NULL":return R.Bi();default:se(44615,{left:e,right:t})}}},Zp=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){switch(br(e.value,t.value)){case"EQ":return R.newValue(Et);case"NOT_EQ":case"TYPE_MISMATCH":return R.newValue(Jt);case"NULL":return R.Bi();default:se(44614,{left:e,right:t})}}},eg=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?R.newValue(Et):R.newValue({booleanValue:kt(e.value,t.value)<0})}},tg=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?R.newValue(Et):br(e.value,t.value)==="EQ"?R.newValue(Jt):R.newValue({booleanValue:kt(e.value,t.value)<0})}},ng=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?R.newValue(Et):R.newValue({booleanValue:kt(e.value,t.value)>0})}},rg=class extends as{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?R.newValue(Et):br(e.value,t.value)==="EQ"?R.newValue(Jt):R.newValue({booleanValue:kt(e.value,t.value)>0})}},sg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ig=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,216);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return R.newValue({arrayValue:{values:[...s].reverse()}})}default:return R.Mi()}}},ag=class{constructor(e){this.expr=e}evaluate(e,t){return X(this.expr.params.length===2,52884),new Ah(new H("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},og=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,1392);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(rn(c)&&rn(h)?"EQ":br(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:se(44613,{value:h,search:c})}if(l)break}if(!l)return R.newValue(Et)}return R.newValue(Jt)}},ug=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,2680);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(rn(c)&&rn(l)?"EQ":br(c,l)){case"EQ":return R.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:se(60403,{value:c,search:l})}return n?R.Bi():R.newValue(Et)}},cg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,38605);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":return R.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return R.Mi()}}},lg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},hg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,1508);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Ve.fromBase64String(s).toUint8Array();return i.reverse(),R.newValue({bytesValue:Ve.fromUint8Array(i).toBase64()})}return R.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return R.newValue({stringValue:a.join("")})}default:return R.Mi()}}},Bg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},dg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},fg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,19400);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}default:return R.Mi()}}},pg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,8486);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?R.newValue({integerValue:Ve.fromBase64String(s).toUint8Array().length}):R.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}case"NULL":return R.Bi();default:return R.Mi()}}},os=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}return n?R.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},gg=class extends os{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=Al.compile(n);return R.newValue({booleanValue:s.matches(e)})}catch(n){return mn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),R.Mi()}}},mg=class extends os{Gi(e,t){try{let n=Al.compile(t);return R.newValue({booleanValue:n.test(e)})}catch{return mn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),R.Mi()}}},Cg=class extends os{Gi(e,t){try{return R.newValue({booleanValue:Al.compile(t).matches(e)})}catch{return mn(`Invalid regex pattern found in regex_match: ${t}, returning error`),R.Mi()}}},Eg=class extends os{Gi(e,t){return R.newValue({booleanValue:e.includes(t)})}},_g=class extends os{Gi(e,t){return R.newValue({booleanValue:e.startsWith(t)})}},yg=class extends os{Gi(e,t){return R.newValue({booleanValue:e.endsWith(t)})}},wg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,29079);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return R.Bi();default:return R.Mi()}}},Dg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,60487);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return R.Bi();default:return R.Mi()}}},Ig=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,28544);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return R.Bi();default:return R.Mi()}}},Tg=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ge(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return R.Mi()}return i?R.Bi():R.newValue({stringValue:s})}},bg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,4483);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return R.Ni();case"MAP":break;default:return R.Mi()}let s=ge(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return R.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?R.Ni():R.newValue(i)}},Pu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=xf(s.value),o=xf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return R.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?R.Mi():R.newValue({doubleValue:c})}},Ag=class extends Pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!wr(n[l])||!wr(s[l]))return;let h=At(n[l]),d=At(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},vg=class extends Pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!wr(n[a])||!wr(s[a]))return;i+=At(n[a])*At(s[a])}return i}},Sg=class extends Pu{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!wr(n[a])||!wr(s[a]))return;let o=At(n[a]),c=At(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},Rg=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,39044);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=xf(n.value);return R.newValue({integerValue:s?.values?.length??0})}case"NULL":return R.Bi();default:return R.Mi()}}},Nu=BigInt(-62135596800),Ou=BigInt(253402300799),vh=BigInt(1e3),Kr=BigInt(1e6),FR=Nu*vh,LR=Ou*vh+BigInt(999),VR=Nu*Kr,MR=Ou*Kr+BigInt(999999);function sC(r){return r>=VR&&r<=MR}function JI(r){return r>=Nu&&r<=Ou}function ku(r,e){let t=BigInt(r);return!(t<Nu||t>Ou)&&!(e<0||e>=1e9)&&(t!==Nu||e===0)&&!(t===Ou&&e>999999999)}function zI(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function iC(r){return BigInt(r.seconds)*Kr+BigInt(Math.trunc(r.nanoseconds/1e3))}var xu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return R.Bi();default:return R.Mi()}}},Pg=class extends xu{toTimestamp(e){if(!sC(e))return R.Mi();let t=Number(e/Kr),n=Number(e%Kr*BigInt(1e3)),s=zI(t,n);return t=s.seconds,n=s.nanos,ku(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},Ng=class extends xu{toTimestamp(e){if(!(function(a){return a>=FR&&a<=LR})(e))return R.Mi();let t=Number(e/vh),n=Number(e%vh*BigInt(1e6)),s=zI(t,n);return t=s.seconds,n=s.nanos,ku(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},Og=class extends xu{toTimestamp(e){if(!JI(e))return R.Mi();let t=Number(e);return R.newValue({timestampValue:{seconds:t,nanos:0}})}},Fu=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ge(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return R.Bi();default:return R.Mi()}let s=Qm(n.value.timestampValue);return ku(s.seconds,s.nanoseconds)?this.zi(s):R.Mi()}},kg=class extends Fu{zi(e){let t=iC(e);return sC(t)?R.newValue({integerValue:`${t.toString()}`}):R.Mi()}},xg=class extends Fu{zi(e){let t=iC(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?R.newValue({integerValue:n.toString()}):R.newValue({integerValue:(n-BigInt(1)).toString()})}},Fg=class extends Fu{zi(e){let t=BigInt(e.seconds);return JI(t)?R.newValue({integerValue:t.toString()}):R.Mi()}},Sh=class{constructor(e){this.expr=e}evaluate(e,t){X(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ge(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ge(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(ee){switch(ee){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return R.Mi();break;case"NULL":n=!0;break;default:return R.Mi()}let o=ge(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return R.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return R.Mi()}catch($){return mn(`Error during timestamp arithmetic: ${$}`),R.Mi()}let h=Qm(s.value.timestampValue);if(!ku(h.seconds,h.nanoseconds))return R.Mi();let d=iC(h),p=this.Ji(d,l);if(!sC(p))return R.Mi();let E=Number(p/Kr),g=p%Kr,P=Number((g<0?g+Kr:g)*BigInt(1e3)),F=g<0?E-1:E;return ku(F,P)?R.newValue({timestampValue:{seconds:F,nanos:P}}):R.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Lg=class extends Sh{Ji(e,t){return e+t}},Vg=class extends Sh{Ji(e,t){return e-t}};/**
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
 */function Lu(r){if((r=$I(r))instanceof Tr)return`fld(${r.fieldName})`;if(r instanceof bi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof rt?`ref(${t.path})`:t instanceof on?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof H)return`fn(${r.name},[${r.params.map(Lu).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Lu).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function GR(r){if(r instanceof wh)return`${r._name}(${Rl(r.fields)})`;if(r instanceof Dh){let e=`${r._name}(${Rl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Rl(r.groups)})`),e}if(r instanceof Ih)return`${r._name}(${Rl(r.groups)})`;if(r instanceof Ai)return`${r._name}(${r.gi})`;if(r instanceof vi)return`${r._name}(${r.collectionId})`;if(r instanceof Va)return`${r._name}()`;if(r instanceof Ma)return`${r._name}(${r.yi.sort()})`;if(r instanceof Si)return`${r._name}(${Lu(r.condition)})`;if(r instanceof Wn)return`${r._name}(${r.limit})`;if(r instanceof gn)return`${r._name}(${(function(t){return t.map(n=>`${Lu(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Rl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Lu(t)}`).join(",")}`}function Cr(r){return r.stages.map(e=>GR(e)).join("|")}function WI(r,e){return Cr(r)===Cr(e)}function ze(r){return r instanceof Ct}function Ww(r){return ze(r)?Cr(r):lu(r)}function QI(r){return ze(r)?Cr(r):(function(t){return`${Xl(sn(t))}|lt:${t.limitType}`})(r)}function pB(r,e){return r instanceof Ct&&e instanceof Ct?WI(r,e):!(r instanceof Ct&&!(e instanceof Ct)||!(r instanceof Ct)&&e instanceof Ct)&&XS(r,e)}function gB(r){return Br(r)?Cr(r):Xl(r)}function aC(r,e){return r instanceof Ct&&e instanceof Ct?WI(r,e):!(r instanceof Ct&&!(e instanceof Ct)||!(r instanceof Ct)&&e instanceof Ct)&&Km(r,e)}function UR(r,e){let t=(function(s){let i=!1,a=[];for(let o of s)if(o instanceof gn)if(i=!0,o.orderings.some(c=>c.expr instanceof Tr&&c.expr.fieldName===Un))a.push(o);else{let c=o.orderings.map(l=>l);c.push(Ml(Un).ascending()),a.push(new gn(c,{}))}else o instanceof Wn&&(i||(a.push(new gn([Ml(Un).ascending()],{})),i=!0)),a.push(o);return i||a.push(new gn([Ml(Un).ascending()],{})),a})(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(n))}return new Ct(r.userDataReader.serializer,t,e)}/**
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
 */var Vu=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&JS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=cu(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=cu(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=fI();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=tI(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(fe.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Ea(this.mutations,e.mutations,(t,n)=>Sw(t,n))&&Ea(this.baseMutations,e.baseMutations,(t,n)=>Sw(t,n))}},Mg=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){X(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return nR})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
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
 */var Rh="";function Ot(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Qw(e)),e=HR(r.get(t),e);return Qw(e)}function HR(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case Rh:t+="";break;default:t+=i}}return t}function Qw(r){return r+Rh+""}function Kn(r){let e=r.length;if(X(e>=2,64408,{path:r}),e===2)return X(r.charAt(0)===Rh&&r.charAt(1)==="",56145,{path:r}),be.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(Rh,i);switch((a<0||a>t)&&se(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:se(61167,{path:r})}i=a+2}return new be(n)}/**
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
 */var zs="remoteDocuments",ic="owner",na="owner",Mu="mutationQueues",jR="userId",bn="mutations",Yw="batchId",ri="userMutationsIndex",Xw=["userId","batchId"];/**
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
 */function Gl(r,e){return[r,Ot(e)]}function YI(r,e,t){return[r,Ot(e),t]}var qR={},Ua="documentMutations",Ph="remoteDocumentsV14",KR=["prefixPath","collectionGroup","readTime","documentId"],Ul="documentKeyIndex",$R=["prefixPath","collectionGroup","documentId"],XI="collectionGroupIndex",JR=["collectionGroup","readTime","prefixPath","documentId"],Gu="remoteDocumentGlobal",Gg="remoteDocumentGlobalKey",Ha="targets",ZI="queryTargetsIndex",zR=["canonicalId","targetId"],ja="targetDocuments",WR=["targetId","path"],oC="documentTargetsIndex",QR=["path","targetId"],Nh="targetGlobalKey",li="targetGlobal",Uu="collectionParents",YR=["collectionId","parent"],qa="clientMetadata",XR="clientId",mB="bundles",ZR="bundleId",CB="namedQueries",eP="name",uC="indexConfiguration",tP="indexId",Ug="collectionGroupIndex",nP="collectionGroup",du="indexState",rP=["indexId","uid"],eT="sequenceNumberIndex",sP=["uid","sequenceNumber"],fu="indexEntries",iP=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],tT="documentKeyIndex",aP=["indexId","uid","orderedDocumentKey"],EB="documentOverlays",oP=["userId","collectionPath","documentId"],Hg="collectionPathOverlayIndex",uP=["userId","collectionPath","largestBatchId"],nT="collectionGroupOverlayIndex",cP=["userId","collectionGroup","largestBatchId"],cC="globals",lP="name",rT=[Mu,bn,Ua,zs,Ha,ic,li,ja,qa,Gu,Uu,mB,CB],hP=[...rT,EB],sT=[Mu,bn,Ua,Ph,Ha,ic,li,ja,qa,Gu,Uu,mB,CB,EB],iT=sT,lC=[...iT,uC,du,fu],BP=lC,aT=[...lC,cC],dP=aT;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oT(r,e,t){let n=r.store(bn),s=r.store(Ua),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,p)=>(o++,p.delete()));i.push(c.next(()=>{X(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=YI(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return x.waitFor(i).next(()=>l)}function Oh(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw se(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hu=class extends fh{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function ot(r,e){let t=ce(r);return ts.Kr(t.Xi,e)}/**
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
 */var ju=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Pi=class r{constructor(e,t,n,s,i=fe.min(),a=fe.min(),o=Ve.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var kh=class{constructor(e){this.es=e}};function fP(r,e){let t;if(e.document)t=hR(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=te.fromSegments(e.noDocument.path),s=Oi(e.noDocument.readTime);t=bt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return se(56709);{let n=te.fromSegments(e.unknownDocument.path),s=Oi(e.unknownDocument.version);t=bt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new Ge(s[0],s[1]);return fe.fromTimestamp(i)})(e.readTime)),t}function Zw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:xh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:bu(i,a.key),fields:a.data.value.mapValue.fields,updateTime:oi(i,a.version.toTimestamp()),createTime:oi(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Ni(e.version)};else{if(!e.isUnknownDocument())return se(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Ni(e.version)}}return n}function xh(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Ni(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Oi(r){let e=new Ge(r.seconds,r.nanoseconds);return fe.fromTimestamp(e)}function Ys(r,e){let t=(e.baseMutations||[]).map(i=>rp(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>rp(r.es,i)),s=Ge.fromMillis(e.localWriteTimeMs);return new Vu(e.batchId,s,t,n)}function ou(r,e){let t=Oi(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?Oi(e.lastLimboFreeSnapshotVersion):fe.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;X((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(pP);return new Ct(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return X(o===1,1966,{count:o}),sn(Ya(mI(a.documents[0])))})(e.query):(function(a){return sn(yI(a))})(e.query),new Pi(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Ve.fromBase64String(e.resumeToken))}function uT(r,e){let t=Ni(e.snapshotVersion),n=Ni(e.lastLimboFreeSnapshotVersion),s;s=Br(e.target)?wI(r.es,e.target):$m(e.target)?EI(r.es,e.target):_I(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:gB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function cT(r){let e=yI({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?eh(e,e.limit,"L"):e}function Pl(r,e){return new ju(e.largestBatchId,rp(r.es,e.overlayMutation))}function eD(r,e){let t=e.path.lastSegment();return[r,Ot(e.path.popLast()),t]}function tD(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Ni(n.readTime),documentKey:Ot(n.documentKey.path),largestBatchId:n.largestBatchId}}function pP(r){switch(r.name){case"collection":return new Ai(r.args[0].referenceValue,{});case"collection_group":return new vi(r.args[1].stringValue,{});case"database":return new Va({});case"documents":return new Ma(r.args.map(e=>e.referenceValue),{});case"where":return new Si(jg(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Wn(typeof e=="number"?e:Number(e),{})}case"sort":return new gn(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new Ru(jg(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function jg(r){return r.fieldReferenceValue?new Tr(Ir("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new H(t.functionValue.name,t.functionValue.args?.map(jg)||[])})(r):bi._fromProto(r)}var Fh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){X(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Mr(e).oi({index:ri,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=Ba(e),a=Mr(e);return a.add({}).next(o=>{X(typeof o=="number",49019);let c=new Vu(o,t,n,s),l=(function(E,g,P){let F=P.baseMutations.map(ee=>sh(E.es,ee)),$=P.mutations.map(ee=>sh(E.es,ee));return{userId:g,batchId:P.batchId,localWriteTimeMs:P.localWriteTime.toMillis(),baseMutations:F,mutations:$}})(this.serializer,this.userId,c),h=[],d=new Fe((p,E)=>me(p.canonicalString(),E.canonicalString()));for(let p of s){let E=YI(this.userId,p.key.path,o);d=d.add(p.key.path.popLast()),h.push(a.put(l)),h.push(i.put(E,qR))}return d.forEach(p=>{h.push(this.indexManager.addToCollectionParentIndex(e,p))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),x.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return Mr(e).get(t).next(n=>n?(X(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Ys(this.serializer,n)):null)}rs(e,t){return this.ts[t]?x.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Mr(e).oi({index:ri,range:s},(a,o,c)=>{o.userId===this.userId&&(X(o.batchId>=n,47524,{ss:n}),i=Ys(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=si;return Mr(e).oi({index:ri,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,si],[this.userId,Number.POSITIVE_INFINITY]);return Mr(e).ni(ri,t).next(n=>n.map(s=>Ys(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Gl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return Ba(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,p=Kn(h);if(l===this.userId&&t.path.isEqual(p))return Mr(e).get(d).next(E=>{if(!E)throw se(61480,{_s:a,batchId:d});X(E.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:E.userId,batchId:d}),i.push(Ys(this.serializer,E))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Fe(me),s=[];return t.forEach(i=>{let a=Gl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=Ba(e).oi({range:o},(l,h,d)=>{let[p,E,g]=l,P=Kn(E);p===this.userId&&i.path.isEqual(P)?n=n.add(g):d.done()});s.push(c)}),x.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Gl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Fe(me);return Ba(e).oi({range:a},(c,l,h)=>{let[d,p,E]=c,g=Kn(p);d===this.userId&&n.isPrefixOf(g)?g.length===s&&(o=o.add(E)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(Mr(e).get(i).next(a=>{if(a===null)throw se(35274,{batchId:i});X(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(Ys(this.serializer,a))}))}),x.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return oT(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),x.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return x.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return Ba(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=Kn(i[1]);s.push(c)}else o.done()}).next(()=>{X(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return lT(e,this.userId,t)}Es(e){return hT(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:si,lastStreamToken:""})}};function lT(r,e,t){let n=Gl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return Ba(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,p]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function Mr(r){return ot(r,bn)}function Ba(r){return ot(r,Ua)}function hT(r){return ot(r,Mu)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qg=class{getBundleMetadata(e,t){return nD(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:Oi(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return nD(e).put((function(s){return{bundleId:s.id,createTime:Ni(Ht(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return rD(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:cT(i.bundledQuery),readTime:Oi(i.readTime)}})(n)})}saveNamedQuery(e,t){return rD(e).put((function(s){return{name:s.name,readTime:Ni(Ht(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function nD(r){return ot(r,mB)}function rD(r){return ot(r,CB)}/**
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
 */var Lh=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ra(e).get(eD(this.userId,t)).next(n=>n?Pl(this.serializer,n):null)}getOverlays(e,t){let n=pn();return x.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=pn();return ra(e).oi((s,i)=>{let a=Pl(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new ju(t,a);s.push(this.hs(e,o))}),x.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(Ot(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(ra(e).si(Hg,o))}),x.waitFor(i)}getOverlaysForCollection(e,t,n){let s=pn(),i=Ot(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return ra(e).ni(Hg,a).next(o=>{for(let c of o){let l=Pl(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=pn(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ra(e).oi({index:nT,range:o},(c,l,h)=>{let d=Pl(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return ra(e).put((function(s,i,a){let[o,c,l]=eD(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:sh(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function ra(r){return ot(r,EB)}/**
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
 */var Kg=class{Ts(e){return ot(e,cC)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ve.fromUint8Array(n):Ve.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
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
 */var dr=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ue(e.integerValue));else if("doubleValue"in e){let n=Ue(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(An(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=rc(e);if(n===de.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===de.ge)this.Ss(e.mapValue,t);else if(n===de.me)this.As(t,999);else if(n===de.fe)this.As(t,7);else if(n===de.de){let s=e.mapValue?.fields,i=s?.[Ia],a=i?.bytesValue,o=An(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(Ve.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===de.Pe)this.vs(e.mapValue,t);else if(n===de.Ve)this.Ds(e.mapValue,t);else if(n===de.Ie)this.Cs(e.mapValue,t);else if(n===de.Re)this.Fs(e.mapValue,t);else if(n===de.Ae){let s=parseFloat(e.mapValue.fields[_r].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):se(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),ya(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ue(e.fields[fs].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Er(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=fi,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ue(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);te.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[fr].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[pi]?.stringValue||"";t.ys(An(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Ia]?.bytesValue||"";t.ys(An(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Hn]?.mapValue?.fields||{};s&&(t.Ls(s[wa]?.stringValue||""),t.Ls(s[Da]?.stringValue||"")),this.gs(t)}};dr.$s=new dr;/**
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
 */var sa=255;function gP(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function sD(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=gP(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var $g=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=sD(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=sD(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(sa),this.Xs(255)}e_(){this.t_(sa),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===sa?(this.Xs(sa),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===sa?(this.t_(sa),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Jg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},zg=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},Xs=class{constructor(){this.r_=new $g,this.ascending=new Jg(this.r_),this.descending=new zg(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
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
 */var Zs=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Hl(this.o_),directionalValue:Hl(this.a_),orderedDocumentKey:Hl(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function Gr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=iD(r.o_,e.o_),t!==0?t:(t=iD(r.a_,e.a_),t!==0?t:te.comparator(r.__,e.__)))}function iD(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Hl(r){return rd()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function aD(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Vh=class{constructor(e){this.E_=new Fe((t,n)=>nt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(X(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=$f(e);if(t!==void 0&&!this.R_(t))return!1;let n=Js(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Fe(nt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ai(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ai(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ai(n.field,n.dir==="asc"?0:1)));return new wi(wi.UNKNOWN_ID,this.collectionId,t,Ra.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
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
 */function BT(r){if(X(r instanceof Te||r instanceof Oe,20012),r instanceof Te){if(r instanceof Yl){let t=r.value.arrayValue?.values?.map(n=>Te.create(r.field,"==",n))||[];return Oe.create(t,"or")}return r}let e=r.filters.map(t=>BT(t));return Oe.create(e,r.op)}function mP(r){if(r.getFilters().length===0)return[];let e=Yg(BT(r));return X(dT(e),7391),Wg(e)||Qg(e)?[e]:e.getFilters()}function Wg(r){return r instanceof Te}function Qg(r){return r instanceof Oe&&jm(r)}function dT(r){return Wg(r)||Qg(r)||(function(t){if(t instanceof Oe&&Vf(t)){for(let n of t.getFilters())if(!Wg(n)&&!Qg(n))return!1;return!0}return!1})(r)}function Yg(r){if(X(r instanceof Te||r instanceof Oe,34018),r instanceof Te)return r;if(r.filters.length===1)return Yg(r.filters[0]);let e=r.filters.map(n=>Yg(n)),t=Oe.create(e,r.op);return t=Mh(t),dT(t)?t:(X(t instanceof Oe,64498),X(va(t),40251),X(t.filters.length>1,57927),t.filters.reduce((n,s)=>hC(n,s)))}function hC(r,e){let t;return X(r instanceof Te||r instanceof Oe,38388),X(e instanceof Te||e instanceof Oe,25473),t=r instanceof Te?e instanceof Te?(function(s,i){return Oe.create([s,i],"and")})(r,e):oD(r,e):e instanceof Te?oD(e,r):(function(s,i){if(X(s.filters.length>0&&i.filters.length>0,48005),va(s)&&va(i))return iI(s,i.getFilters());let a=Vf(s)?s:i,o=Vf(s)?i:s,c=a.filters.map(l=>hC(l,o));return Oe.create(c,"or")})(r,e),Mh(t)}function oD(r,e){if(va(e))return iI(e,r.getFilters());{let t=e.filters.map(n=>hC(r,n));return Oe.create(t,"or")}}function Mh(r){if(X(r instanceof Te||r instanceof Oe,11850),r instanceof Te)return r;let e=r.getFilters();if(e.length===1)return Mh(e[0]);if(rI(r))return r;let t=e.map(s=>Mh(s)),n=[];return t.forEach(s=>{s instanceof Te?n.push(s):s instanceof Oe&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Oe.create(n,r.op)}/**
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
 */var Xg=class{constructor(){this.f_=new qu}addToCollectionParentIndex(e,t){return this.f_.add(t),x.resolve()}getCollectionParents(e,t){return x.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return x.resolve()}deleteFieldIndex(e,t){return x.resolve()}deleteAllFieldIndexes(e){return x.resolve()}createTargetIndexes(e,t){return x.resolve()}getDocumentsMatchingTarget(e,t){return x.resolve(null)}getIndexType(e,t){return x.resolve(0)}getFieldIndexes(e,t){return x.resolve([])}getNextCollectionGroupToUpdate(e){return x.resolve(null)}getMinOffset(e,t){return x.resolve(_n.min())}getMinOffsetFromCollectionGroup(e,t){return x.resolve(_n.min())}updateCollectionGroup(e,t,n){return x.resolve()}updateIndexEntries(e,t){return x.resolve()}},qu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Fe(be.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Fe(be.comparator)).toArray()}};/**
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
 */var uD="IndexedDbIndexManager",Nl=new Uint8Array(0),Zg=class{constructor(e,t){this.databaseId=t,this.m_=new qu,this.p_=new Sn(n=>Xl(n),(n,s)=>Km(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:Ot(s)};return cD(e).put(i)}return x.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[AD(t),""],!1,!0);return cD(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(Kn(a.parent))}return n})}addFieldIndex(e,t){let n=ru(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=aa(e);return i.next(o=>{a.put(tD(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=ru(e),s=aa(e),i=ia(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ru(e),n=ia(e),s=aa(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return x.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Vh(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=ia(e),s=!0,i=new Map;return x.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=Ee(),o=[];return x.forEach(i,(c,l)=>{z(uD,`Using index ${(function(Q){return`id=${Q.indexId}|cg=${Q.collectionGroup}|f=${Q.fields.map(ie=>`${ie.fieldPath}:${ie.kind}`).join(",")}`})(c)} to execute ${Xl(t)}`);let h=(function(Q,ie){let _e=$f(ie);if(_e===void 0)return null;for(let he of Zl(Q,_e.fieldPath))switch(he.op){case"array-contains-any":return he.value.arrayValue.values||[];case"array-contains":return[he.value]}return null})(l,c),d=(function(Q,ie){let _e=new Map;for(let he of Js(ie))for(let T of Zl(Q,he.fieldPath))switch(T.op){case"==":case"in":_e.set(he.fieldPath.canonicalString(),T.value);break;case"not-in":case"!=":return _e.set(he.fieldPath.canonicalString(),T.value),Array.from(_e.values())}return null})(l,c),p=(function(Q,ie){let _e=[],he=!0;for(let T of Js(ie)){let C=T.kind===0?kw(Q,T.fieldPath,Q.startAt):xw(Q,T.fieldPath,Q.startAt);_e.push(C.value),he&&(he=C.inclusive)}return new Dr(_e,he)})(l,c),E=(function(Q,ie){let _e=[],he=!0;for(let T of Js(ie)){let C=T.kind===0?xw(Q,T.fieldPath,Q.endAt):kw(Q,T.fieldPath,Q.endAt);_e.push(C.value),he&&(he=C.inclusive)}return new Dr(_e,he)})(l,c),g=this.w_(c,l,p),P=this.w_(c,l,E),F=this.b_(c,l,d),$=this.S_(c.indexId,h,g,p.inclusive,P,E.inclusive,F);return x.forEach($,ee=>n.ii(ee,t.limit).next(Q=>{Q.forEach(ie=>{let _e=te.fromSegments(ie.documentKey);a.has(_e)||(a=a.add(_e),o.push(_e))})}))}).next(()=>o)}return x.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=mP(Oe.create(e.filters,"and")).map(n=>zf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let p=t?this.x_(t[d/l]):Nl,E=this.v_(e,p,n[d%l],s),g=this.D_(e,p,i[d%l],a),P=o.map(F=>this.v_(e,p,F,!0));h.push(...this.createRange(E,g,P))}return h}v_(e,t,n,s){let i=new Zs(e,te.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new Zs(e,te.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Vh(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return x.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Fe(nt.comparator),h=!1;for(let d of c.filters)for(let p of d.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?h=!0:l=l.add(p.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new Xs;for(let s of Js(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);dr.$s.Ps(i,a)}return n.n_()}x_(e){let t=new Xs;return dr.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new Xs;return dr.$s.Ps(gi(this.databaseId,t),n.i_((function(i){let a=Js(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new Xs);let i=0;for(let a of Js(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&Qr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);dr.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new Xs;c.seed(o.n_()),dr.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof Te&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=ru(e),s=aa(e);return(t?n.ni(Ug,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return x.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let p=d?new Ra(d.sequenceNumber,new _n(Oi(d.readTime),new te(Kn(d.documentKey)),d.largestBatchId)):Ra.empty(),E=h.fields.map(([g,P])=>new ai(nt.fromServerFormat(g),P));return new wi(h.indexId,h.collectionGroup,E,p)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:me(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=ru(e),i=aa(e);return this.B_(e).next(a=>s.ni(Ug,IDBKeyRange.bound(t,t)).next(o=>x.forEach(o,c=>i.put(tD(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return x.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?x.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),x.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?x.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return ia(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return ia(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=ia(e),i=new Fe(Gr);return s.oi({index:tT,range:IDBKeyRange.only([n.indexId,this.uid,Hl(this.F_(n,t))])},(a,o)=>{i=i.add(new Zs(n.indexId,t,aD(o.arrayValue),aD(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Fe(Gr),s=this.C_(t,e);if(s==null)return n;let i=$f(t);if(i!=null){let a=e.data.field(i.fieldPath);if(Qr(a))for(let o of a.arrayValue.values||[])n=n.add(new Zs(t.indexId,e.key,this.x_(o),s))}else n=n.add(new Zs(t.indexId,e.key,Nl,s));return n}k_(e,t,n,s,i){z(uD,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,p){let E=c.getIterator(),g=l.getIterator(),P=ta(E),F=ta(g);for(;P||F;){let $=!1,ee=!1;if(P&&F){let Q=h(P,F);Q<0?ee=!0:Q>0&&($=!0)}else P!=null?ee=!0:$=!0;$?(d(F),F=ta(g)):ee?(p(P),P=ta(E)):(P=ta(E),F=ta(g))}})(s,i,Gr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),x.waitFor(a)}B_(e){let t=1;return aa(e).oi({index:eT,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>Gr(a,o)).filter((a,o,c)=>!o||Gr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=Gr(a,e),c=Gr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Nl,te.empty()),c=s[a+1].l_(this.uid,Nl,te.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return Gr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(lD)}getMinOffset(e,t){return x.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||se(44426))).next(lD)}};function cD(r){return ot(r,Uu)}function ia(r){return ot(r,fu)}function ru(r){return ot(r,uC)}function aa(r){return ot(r,du)}function lD(r){X(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;qm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new _n(e.readTime,e.documentKey,t)}/**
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
 */var us=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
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
 */var em=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new us(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>fe.fromTimestamp(new Ge(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>oa(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(X(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return oa(e).oi((a,o)=>{let c=ou(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>x.waitFor(i)).next(()=>s)}forEachTarget(e,t){return oa(e).oi((n,s)=>{let i=ou(this.serializer,s);t(i)})}z_(e){return hD(e).get(Nh).next(t=>(X(t!==null,2888),t))}H_(e,t){return hD(e).put(Nh,t)}J_(e,t){return oa(e).put(uT(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=gB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return oa(e).oi({range:s,index:ZI},(a,o,c)=>{let l=ou(this.serializer,o);aC(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=jr(e);return t.forEach(a=>{let o=Ot(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),x.waitFor(s)}removeMatchingKeys(e,t,n){let s=jr(e);return x.forEach(t,i=>{let a=Ot(i.path);return x.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=jr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=jr(e),i=Ee();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=Kn(a[1]),h=new te(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=Ot(t.path),s=IDBKeyRange.bound([n],[AD(n)],!1,!0),i=0;return jr(e).oi({index:oC,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return oa(e).get(t).next(n=>n?ou(this.serializer,n):null)}};function oa(r){return ot(r,Ha)}function hD(r){return ot(r,li)}function jr(r){return ot(r,ja)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tm=class{constructor(e,t){this.db=e,this.garbageCollector=OI(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return Ol(e,n)}removeReference(e,t,n){return Ol(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Ol(e,t)}eo(e,t){return(function(s,i){let a=!1;return hT(s).ai(o=>lT(s,o,i).next(c=>(c&&(a=!0),x.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,fe.min()),jr(e).delete((function(d){return[0,Ot(d.path)]})(a))))});s.push(c)}}).next(()=>x.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Ol(e,t)}X_(e,t){let n=jr(e),s,i=Nt.Lr;return n.oi({index:oC},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Nt.Lr&&t(new te(Kn(s)),i),i=l,s=c):i=Nt.Lr}).next(()=>{i!==Nt.Lr&&t(new te(Kn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Ol(r,e){return jr(r).put((function(n,s){return{targetId:0,path:Ot(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function fT(r,e){let t=e;for(let n of r.stages)t=CP({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function _B(r,e){return fT(r,[e]).length>0}function pT(r,e){return ze(r)?_B(r,e):lB(r,e)}function CP(r,e,t){if(e instanceof Ai)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Si)return(function(s,i,a){return a.filter(o=>{let c=Bu(ge(i.condition).evaluate(s,o));return c!==void 0&&Cn(c,Jt)})})(r,e,t);if(e instanceof vi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Va)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Ma)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Wn)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof gn)return(function(s,i,a){let o=i.orderings.map(c=>({no:ge(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let p=Bu(h.evaluate(s,c)),E=Bu(h.evaluate(s,l)),g=kt(p??yr,E??yr);if(g!==0)return d==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function nm(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof gn)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=Bu(ge(s.expr).evaluate({serializer:r.serializer},t)),a=Bu(ge(s.expr).evaluate({serializer:r.serializer},n)),o=kt(i||yr,a||yr);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function Tf(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Wn)return{limit:t.limit}}}/**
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
 */var Gh=class{constructor(){this.changes=new Sn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,bt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?x.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var rm=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Ur(e).put(n)}removeEntry(e,t,n){return Ur(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],xh(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=bt.newInvalidDocument(t);return Ur(e).oi({index:Ul,range:IDBKeyRange.only(su(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:bt.newInvalidDocument(t)};return Ur(e).oi({index:Ul,range:IDBKeyRange.only(su(t))},(s,i)=>{n={document:this.io(t,i),size:Oh(i)}}).next(()=>n)}getEntries(e,t){let n=at();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=at();return Ur(e).oi((n,s)=>{let i=this.io(te.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=at(),s=new He(te.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,Oh(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return x.resolve();let s=new Fe(fD);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(su(s.first()),su(s.last())),a=s.getIterator(),o=a.getNext();return Ur(e).oi({index:Ul,range:i},(c,l,h)=>{let d=te.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&fD(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(su(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=ze(t)?be.fromString(sc(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),xh(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Ur(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=at();for(let d of l){let p=this.io(te.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);p.isFoundDocument()&&(pT(t,p)||s.has(p.key))&&(h=h.insert(p.key,p))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=at(),a=dD(t,n),o=dD(t,_n.max());return Ur(e).oi({index:XI,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(te.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new sm(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return BD(e).get(Gg).next(t=>(X(!!t,20021),t))}ro(e,t){return BD(e).put(Gg,t)}io(e,t){if(t){let n=fP(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(fe.min())))return n}return bt.newInvalidDocument(e)}};function gT(r){return new rm(r)}var sm=class extends Gh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new Sn(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Fe((i,a)=>me(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=Zw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=Oh(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=Zw(this.uo.serializer,a.convertToNoDocument(fe.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),x.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function BD(r){return ot(r,Gu)}function Ur(r){return ot(r,Ph)}function su(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function dD(r,e){let t=e.documentKey.path.toArray();return[r,xh(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function fD(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=me(t[i],n[i]),s)return s;return s=me(t.length,n.length),s||(s=me(t[t.length-2],n[n.length-2]),s||me(t[t.length-1],n[n.length-1]))}/**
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
 */var im=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Uh=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&cu(n.mutation,s,nn.empty(),Ge.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ee()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ee()){let s=pn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Ws();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=pn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ee()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=at(),a=hu(),o=(function(){return hu()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof vn)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),cu(h.mutation,l,h.mutation.getFieldMask(),Ge.now())):a.set(l.key,nn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new im(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=hu(),s=new He((a,o)=>a-o),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||nn.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||Ee()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=fI();h.forEach(p=>{if(!i.has(p)){let E=tI(t.get(p),n.get(p));E!==null&&d.set(p,E),i=i.add(p)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return x.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return ze(t)?this.getDocumentsMatchingPipeline(e,t,n,s):QS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Jm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):x.resolve(pn()),o=Sa,c=i;return a.next(l=>x.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?x.resolve():this.remoteDocumentCache.getEntry(e,h).next(p=>{c=c.insert(h,p)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,Ee())).next(h=>({batchId:o,changes:dI(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new te(t)).next(n=>{let s=Ws();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Ws();return this.indexManager.getCollectionParents(e,i).next(o=>x.forEach(o,c=>{let l=(function(d,p){return new Di(p,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>lB(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(mr(t)==="collection_group"){let i=rC(t),a=Ws();return this.indexManager.getCollectionParents(e,i).next(o=>x.forEach(o,c=>{let l=(function(d,p){let E=d.stages.map(g=>g instanceof vi?new Ai(p.canonicalString(),{}):g);return new Ct(d.serializer,E)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,p)=>{a=a.insert(d,p)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,mr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=Ee();for(let c of bh(t))o=o.add(te.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new W("invalid-argument",`Invalid pipeline source to execute offline: ${Cr(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>_B(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,bt.newInvalidDocument(o)))});let s=Ws();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&cu(o.mutation,a,nn.empty(),Ge.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(mr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,be.fromString(sc(t)),n);case"collection_group":throw new W("invalid-argument",`Unexpected collection group pipeline: ${Cr(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,bh(t).map(s=>te.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new W("invalid-argument",`Failed to get overlays for pipeline: ${Cr(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var am=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return x.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Ht(s.createTime)}})(t)),x.resolve()}getNamedQuery(e,t){return x.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:cT(s.bundledQuery),readTime:Ht(s.readTime)}})(t)),x.resolve()}};/**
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
 */var om=class{constructor(){this.overlays=new He(te.comparator),this.ho=new Map}getOverlay(e,t){return x.resolve(this.overlays.get(t))}getOverlays(e,t){let n=pn();return x.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=pn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),x.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),x.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),x.resolve()}getOverlaysForCollection(e,t,n){let s=pn(),i=t.length+1,a=new te(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return x.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new He((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=pn(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=pn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return x.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new ju(t,n));let i=this.ho.get(t);i===void 0&&(i=Ee(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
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
 */var um=class{constructor(){this.sessionToken=Ve.EMPTY_BYTE_STRING}getSessionToken(e){return x.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,x.resolve()}};/**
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
 */var Ku=class{constructor(){this.To=new Fe(tt.Po),this.Io=new Fe(tt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new tt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new tt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new te(new be([])),n=new tt(t,e),s=new tt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new te(new be([])),n=new tt(t,e),s=new tt(t,e+1),i=Ee();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new tt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},tt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return te.comparator(e.key,t.key)||me(e.wo,t.wo)}static Ro(e,t){return me(e.wo,t.wo)||te.comparator(e.key,t.key)}};/**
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
 */var cm=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Fe(tt.Po)}checkEmpty(e){return x.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Vu(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new tt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return x.resolve(a)}lookupMutationBatch(e,t){return x.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return x.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return x.resolve(this.mutationQueue.length===0?si:this.ss-1)}getAllMutationBatches(e){return x.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new tt(t,0),s=new tt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),x.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Fe(me);return t.forEach(s=>{let i=new tt(s,0),a=new tt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),x.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;te.isDocumentKey(i)||(i=i.child(""));let a=new tt(new te(i),0),o=new Fe(me);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),x.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){X(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return x.forEach(t.mutations,s=>{let i=new tt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new tt(t,0),s=this.bo.firstAfterOrEqual(n);return x.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,x.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var lm=class{constructor(e){this.Co=e,this.docs=(function(){return new He(te.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return x.resolve(n?n.document.mutableCopy():bt.newInvalidDocument(t))}getEntries(e,t){let n=at();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():bt.newInvalidDocument(s))}),x.resolve(n)}getAllEntries(e){let t=at();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),x.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;ze(t)?(i=be.fromString(sc(t)),a=h=>_B(t,h)):(i=t.path,a=h=>lB(t,h));let o=at(),c=new te(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||qm(cI(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return x.resolve(o)}getAllFromCollectionGroup(e,t,n,s){se(9500)}Fo(e,t){return x.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new hm(this)}getSize(e){return x.resolve(this.size)}},hm=class extends Gh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),x.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var Bm=class{constructor(e){this.persistence=e,this.Oo=new Sn(t=>gB(t),aC),this.lastRemoteSnapshotVersion=fe.min(),this.highestTargetId=0,this.Mo=0,this.No=new Ku,this.targetCount=0,this.Bo=us.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),x.resolve()}getLastRemoteSnapshotVersion(e){return x.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return x.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),x.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),x.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new us(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,x.resolve()}updateTargetData(e,t){return this.J_(t),x.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,x.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),x.waitFor(i).next(()=>s)}getTargetCount(e){return x.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return x.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),x.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),x.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),x.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return x.resolve(n)}containsKey(e,t){return x.resolve(this.No.containsKey(t))}};/**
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
 */var $u=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Nt(0),this.Uo=!1,this.Uo=!0,this.ko=new um,this.referenceDelegate=e(this),this.Qo=new Bm(this),this.indexManager=new Xg,this.remoteDocumentCache=(function(s){return new lm(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new kh(t),this.Ko=new am(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new om,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new cm(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){z("MemoryPersistence","Starting transaction:",e);let s=new dm(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return x.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},dm=class extends fh{constructor(e){super(),this.currentSequenceNumber=e}},Hh=class r{constructor(e){this.persistence=e,this.zo=new Ku,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw se(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),x.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),x.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),x.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return x.forEach(this.Yo,n=>{let s=te.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,fe.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return x.or([()=>x.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},jh=class r{constructor(e,t){this.persistence=e,this.Xo=new Sn(n=>Ot(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=OI(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return x.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return x.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?x.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,fe.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),x.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),x.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),x.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),x.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=zl(e.data.value)),t}eo(e,t,n){return x.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return x.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fm=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new ph("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(ic)})(e),(function(c){c.createObjectStore(Mu,{keyPath:jR}),c.createObjectStore(bn,{keyPath:Yw,autoIncrement:!0}).createIndex(ri,Xw,{unique:!0}),c.createObjectStore(Ua)})(e),pD(e),(function(c){c.createObjectStore(zs)})(e));let a=x.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(ja),c.deleteObjectStore(Ha),c.deleteObjectStore(li)})(e),pD(e)),a=a.next(()=>(function(c){let l=c.store(li),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:fe.min().toTimestamp(),targetCount:0};return l.put(Nh,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(bn).ni().next(d=>{c.deleteObjectStore(bn),c.createObjectStore(bn,{keyPath:Yw,autoIncrement:!0}).createIndex(ri,Xw,{unique:!0});let p=l.store(bn),E=d.map(g=>p.put(g));return x.waitFor(E)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(qa,{keyPath:XR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(Gu)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(mB,{keyPath:ZR})})(e),(function(c){c.createObjectStore(CB,{keyPath:eP})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(EB,{keyPath:oP});l.createIndex(Hg,uP,{unique:!1}),l.createIndex(nT,cP,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(Ph,{keyPath:KR});l.createIndex(Ul,$R),l.createIndex(XI,JR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(zs))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(uC,{keyPath:tP,autoIncrement:!0}).createIndex(Ug,nP,{unique:!1}),c.createObjectStore(du,{keyPath:rP}).createIndex(eT,sP,{unique:!1}),c.createObjectStore(fu,{keyPath:iP}).createIndex(tT,aP,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(du).clear()}).next(()=>{t.objectStore(fu).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(cC,{keyPath:lP})})(e)})),n<18&&s>=18&&rd()&&(a=a.next(()=>{t.objectStore(du).clear()}).next(()=>{t.objectStore(fu).clear()})),a}ta(e){let t=0;return e.store(zs).oi((n,s)=>{t+=Oh(s)}).next(()=>{let n={byteSize:t};return e.store(Gu).put(Gg,n)})}ea(e){let t=e.store(Mu),n=e.store(bn);return t.ni().next(s=>x.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,si],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(ri,a).next(o=>x.forEach(o,c=>{X(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=Ys(this.serializer,c);return oT(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(ja),n=e.store(zs);return e.store(li).get(Nh).next(s=>{let i=[];return n.oi((a,o)=>{let c=new be(a),l=(function(d){return[0,Ot(d)]})(c);i.push(t.get(l).next(h=>h?x.resolve():(d=>t.put({targetId:0,path:Ot(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>x.waitFor(i))})}ra(e,t){e.createObjectStore(Uu,{keyPath:YR});let n=t.store(Uu),s=new qu,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Ot(c)})}};return t.store(zs).oi({_i:!0},(a,o)=>{let c=new be(a);return i(c.popLast())}).next(()=>t.store(Ua).oi({_i:!0},([a,o,c],l)=>{let h=Kn(o);return i(h.popLast())}))}ia(e){let t=e.store(Ha);return t.oi((n,s)=>{let i=ou(this.serializer,s),a=uT(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(zs),s=[];return n.oi((i,a)=>{let o=t.store(Ph),c=(function(d){return d.document?new te(be.fromString(d.document.name).popFirst(5)):d.noDocument?te.fromSegments(d.noDocument.path):d.unknownDocument?te.fromSegments(d.unknownDocument.path):se(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>x.waitFor(s))}_a(e,t){let n=t.store(bn),s=gT(this.serializer),i=new $u(Hh.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??Ee();Ys(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),x.forEach(o,(c,l)=>{let h=new mt(l),d=Lh.ns(this.serializer,h),p=i.getIndexManager(h),E=Fh.ns(h,this.serializer,p,i.referenceDelegate);return new Uh(s,E,d,p).recalculateAndSaveOverlaysForDocumentKeys(new Hu(t,Nt.Lr),c).next()})})}};function pD(r){r.createObjectStore(ja,{keyPath:WR}).createIndex(oC,QR,{unique:!0}),r.createObjectStore(Ha,{keyPath:"targetId"}).createIndex(ZI,zR,{unique:!0}),r.createObjectStore(li)}var Hr="IndexedDbPersistence",bf=18e5,Af=5e3,vf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",mT="main",pm=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=p=>Promise.resolve(),!r.En())throw new W(U.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new tm(this,s),this.Pa=t+mT,this.serializer=new kh(c),this.Ia=new ts(this.Pa,this.ua,new fm(this.serializer)),this.ko=new Kg,this.Qo=new em(this.referenceDelegate,this.serializer),this.remoteDocumentCache=gT(this.serializer),this.Ko=new qg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Xe(Hr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new W(U.FAILED_PRECONDITION,vf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Nt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>kl(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(gs(e))return z(Hr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return z(Hr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return iu(e).get(na).next(t=>x.resolve(this.ba(t)))}Sa(e){return kl(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,bf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=ot(t,qa);return n.ni().next(s=>{let i=this.Da(s,bf),a=s.filter(o=>i.indexOf(o)===-1);return x.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?x.resolve(!0):iu(e).get(na).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Af)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new W(U.FAILED_PRECONDITION,vf);return!1}}return!(!this.networkEnabled||!this.inForeground)||kl(e).ni().next(n=>this.Da(n,Af).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&z(Hr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[ic,qa],e=>{let t=new Hu(e,Nt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>kl(e).ni().next(t=>this.Da(t,bf).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return Fh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Zg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Lh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){z(Hr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?dP:c===17?aT:c===16?BP:c===15?lC:c===14?iT:c===13?sT:c===12?hP:c===11?rT:void se(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new Hu(o,this.$o?this.$o.next():Nt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Xe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new W(U.FAILED_PRECONDITION,RI);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return iu(e).get(na).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Af)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new W(U.FAILED_PRECONDITION,vf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return iu(e).put(na,t)}static En(){return ts.En()}ya(e){let t=iu(e);return t.get(na).next(n=>this.ba(n)?(z(Hr,"Releasing primary lease."),t.delete(na)):x.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Xe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;nd()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return z(Hr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Xe(Hr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Xe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function iu(r){return ot(r,ic)}function kl(r){return ot(r,qa)}function BC(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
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
 */var gm=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=Ee(),s=Ee();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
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
 */function EP(r,e){return te.comparator(r.key,e.key)}/**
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
 */var mm=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var qh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return nd()?8:PI(Qe())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new mm;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return ze(t)?x.resolve():n.documentReadCount<this.Wa?(ua()<=Ie.DEBUG&&z("QueryEngine","SDK will not create cache indexes for query:",lu(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),x.resolve()):(ua()<=Ie.DEBUG&&z("QueryEngine","Query:",lu(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(ua()<=Ie.DEBUG&&z("QueryEngine","The SDK decides to create cache indexes for query:",lu(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,sn(t))):x.resolve())}za(e,t){if(ze(t))return x.resolve(null);let n=t;if(Fw(n))return x.resolve(null);let s=sn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=eh(n,null,"F"),s=sn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=Ee(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,eh(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(ze(t)?(function(a){for(let o of a.stages){if(o instanceof Wn||o instanceof Th)return!1;if(o instanceof Si){if(o.condition instanceof _h&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Tr&&o.condition._expr.params[0].fieldName===Un)continue;return!1}}return!0})(t):Fw(t))||s.isEqual(fe.min())?x.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?x.resolve(null):(ua()<=Ie.DEBUG&&z("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Ww(t)),this.eu(e,a,t,uI(s,Sa)).next(o=>o))})}Za(e,t){let n,s;return ze(e)?(n=new Fe(EP),s=i=>_B(e,i)):(n=new Fe(zm(e)),s=i=>lB(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(ze(e))return(function(o){return o.stages.some(c=>c instanceof Wn||c instanceof Th)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return ua()<=Ie.DEBUG&&z("QueryEngine","Using full collection scan to execute query:",Ww(t)),this.ja.getDocumentsMatchingQuery(e,t,_n.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dC="LocalStore",_P=3e8,Cm=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new He(me),this.ru=new Sn(i=>gB(i),aC),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Uh(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function CT(r,e,t,n){return new Cm(r,e,t,n)}async function ET(r,e){let t=ce(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=Ee();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function yP(r,e){let t=ce(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,p=d.keys(),E=x.resolve();return p.forEach(g=>{E=E.next(()=>h.getEntry(c,g)).next(P=>{let F=l.docVersions.get(g);X(F!==null,48541),P.version.compareTo(F)<0&&(d.applyToRemoteDocument(P,l),P.isValidDocument()&&(P.setReadTime(l.commitVersion),h.addEntry(P)))})}),E.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=Ee();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function _T(r){let e=ce(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function wP(r,e){let t=ce(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let p=s.get(d);if(!p)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let E=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?E=E.withResumeToken(Ve.EMPTY_BYTE_STRING,fe.min()).withLastLimboFreeSnapshotVersion(fe.min()):h.resumeToken.approximateByteSize()>0&&(E=E.withResumeToken(h.resumeToken,n)),s=s.insert(d,E),(function(P,F,$){return P.resumeToken.approximateByteSize()===0||F.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=_P?!0:$.addedDocuments.size+$.modifiedDocuments.size+$.removedDocuments.size>0})(p,E,h)&&o.push(t.Qo.updateTargetData(i,E))});let c=at(),l=Ee();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(DP(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(fe.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return x.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function DP(r,e,t){let n=Ee(),s=Ee();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=at();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(fe.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):z(dC,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function IP(r,e){let t=ce(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=si),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function Kh(r,e){let t=ce(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,x.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Pi(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Ka(r,e,t){let n=ce(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!gs(a))throw a;z(dC,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function Em(r,e,t){let n=ce(r),s=fe.min(),i=Ee();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=ce(c),p=d.ru.get(h);return p!==void 0?x.resolve(d.nu.get(p)):d.Qo.getTargetData(l,h)})(n,a,ze(e)?e:sn(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:fe.min(),t?i:Ee())).next(o=>(wT(n,o),{documents:o,cu:i})))}function yT(r,e){let t=ce(r),n=ce(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function _m(r,e){let t=ce(r),n=t.iu.get(e)||fe.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,uI(n,Sa),Number.MAX_SAFE_INTEGER)).then(s=>(wT(t,s),s))}function wT(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||fe.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ym=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Xe(t),this.Au=!1):z("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var Yn="RemoteStore",wm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new us(1e3),this.xu=new us(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{ki(this)&&(z(Yn,"Restarting streams for network reachability change."),await(async function(c){let l=ce(c);l.vu.add(4),await ac(l),l.Fu.set("Unknown"),l.vu.delete(4),await yB(l)})(this))})}),this.Fu=new ym(n,s)}};async function yB(r){if(ki(r))for(let e of r.Du)await e(!0)}async function ac(r){for(let e of r.Du)await e(!1)}function Dm(r,e){return r.wu.get(e)||void 0}function wB(r,e){let t=ce(r),n=Dm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=Dm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(p,E){return E%2!=0?p.xu.next():p.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);z(Yn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Pi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),gC(t)?pC(t):Za(t).cr()&&fC(t,i)}function $a(r,e){let t=ce(r),n=Za(t),s=Dm(t,e);z(Yn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&DT(t,s),t.yu.size===0&&(n.cr()?n.hr():ki(t)&&t.Fu.set("Unknown"))}function fC(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(fe.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void z(Yn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}Za(r).wr(e)}function DT(r,e){r.Ou.st(e),Za(r).br(e)}function pC(r){r.Ou=new Yf({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):Ee()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),Za(r).start(),r.Fu.Vu()}function gC(r){return ki(r)&&!Za(r).ur()&&r.yu.size>0}function ki(r){return ce(r).vu.size===0}function IT(r){r.Ou=void 0}async function TP(r){r.Fu.set("Online")}async function bP(r){r.yu.forEach((e,t)=>{fC(r,e)})}async function AP(r,e){IT(r),gC(r)?(r.Fu.mu(e),pC(r)):r.Fu.set("Unknown")}async function vP(r,e,t){if(r.Fu.set("Online"),e instanceof nh&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){z(Yn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await $h(r,n)}else if(e instanceof ma?r.Ou.It(e):e instanceof th?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(fe.min()))try{let n=await _T(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ve.EMPTY_BYTE_STRING,d.snapshotVersion)),DT(i,l);let p=new Pi(d.target,l,h,d.sequenceNumber);fC(i,p)});let c=(function(h,d){let p=new Map;d.targetChanges.forEach((g,P)=>{let F=h.bu.get(P);F!==void 0&&p.set(F,g)});let E=new He(me);return d.targetMismatches.forEach((g,P)=>{let F=h.bu.get(g);F!==void 0&&(E=E.insert(F,P))}),new Pa(d.snapshotVersion,p,E,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){z(Yn,"Failed to raise snapshot:",n),await $h(r,n)}}async function $h(r,e,t){if(!gs(e))throw e;r.vu.add(1),await ac(r),r.Fu.set("Offline"),t||(t=()=>_T(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{z(Yn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await yB(r)})}function TT(r,e){return e().catch(t=>$h(r,t,e))}async function Xa(r){let e=ce(r),t=cs(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:si;for(;SP(e);)try{let s=await IP(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,RP(e,s)}catch(s){await $h(e,s)}bT(e)&&AT(e)}function SP(r){return ki(r)&&r.gu.length<10}function RP(r,e){r.gu.push(e);let t=cs(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function bT(r){return ki(r)&&!cs(r).ur()&&r.gu.length>0}function AT(r){cs(r).start()}async function PP(r){cs(r).Fr()}async function NP(r){let e=cs(r);for(let t of r.gu)e.vr(t.mutations)}async function OP(r,e,t){let n=r.gu.shift(),s=Mg.from(n,e,t);await TT(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Xa(r)}async function kP(r,e){e&&cs(r).Sr&&await(async function(n,s){if((function(a){return eR(a)&&a!==U.ABORTED})(s.code)){let i=n.gu.shift();cs(n).Er(),await TT(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Xa(n)}})(r,e),bT(r)&&AT(r)}async function gD(r,e){let t=ce(r);t.asyncQueue.verifyOperationInProgress(),z(Yn,"RemoteStore received new credentials");let n=ki(t);t.vu.add(3),await ac(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await yB(t)}async function Im(r,e){let t=ce(r);e?(t.vu.delete(2),await yB(t)):e||(t.vu.add(2),await ac(t),t.Fu.set("Unknown"))}function Za(r){return r.Mu||(r.Mu=(function(t,n,s){let i=ce(t);return i.Mr(),new hp(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:TP.bind(null,r),wn:bP.bind(null,r),Sn:AP.bind(null,r),yr:vP.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),gC(r)?pC(r):r.Fu.set("Unknown")):(await r.Mu.stop(),IT(r))})),r.Mu}function cs(r){return r.Nu||(r.Nu=(function(t,n,s){let i=ce(t);return i.Mr(),new Bp(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:PP.bind(null,r),Sn:kP.bind(null,r),Dr:NP.bind(null,r),Cr:OP.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await Xa(r)):(await r.Nu.stop(),r.gu.length>0&&(z(Yn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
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
 */var Ju=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Xe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var Tm=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new an,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new W(U.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function mC(r,e){if(Xe("AsyncQueue",`${e}: ${r}`),gs(r))return new W(U.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pu="IndexBackfiller",bm=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){z(pu,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();z(pu,`Documents written: ${t}`)}catch(t){gs(t)?z(pu,"Ignoring IndexedDB error during index backfill: ",t):await ps(t)}await this.Ju(6e4)})}},Am=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return x.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return z(pu,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(z(pu,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=cI(i);qm(a,n)>0&&(n=a)}),new _n(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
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
 */var vT="firestore_clients";function mD(r,e){return`${vT}_${r}_${e}`}var ST="firestore_mutations";function CD(r,e,t){let n=`${ST}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var RT="firestore_targets";function Sf(r,e){return`${RT}_${r}_${e}`}/**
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
 */var Gn="SharedClientState",Jh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new W(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Xe(Gn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},gu=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new W(n.error.code,n.error.message))),i?new r(e,n.state,s):(Xe(Gn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},zh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=Wm();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=LD(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Xe(Gn,`Failed to parse client data for instance '${e}': ${t}`),null)}},vm=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Xe(Gn,`Failed to parse online state: ${e}`),null)}},zu=class{constructor(){this.activeTargetIds=Wm()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},mu=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new He(me),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=mD(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new zu),this.hc=new RegExp(`^${vT}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${ST}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${RT}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(mD(this.persistenceKey,n));if(s){let i=zh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(Sf(this.persistenceKey,e));if(s){let i=gu.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Sf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return z(Gn,"READ",e,t),t}setItem(e,t){z(Gn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){z(Gn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(z(Gn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Xe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=Nt.Lr;if(i!=null)try{let o=JSON.parse(i);X(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Xe(Gn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==Nt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new Jh(this.currentUser,e,t,n),i=CD(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=CD(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=Sf(this.persistenceKey,e),i=new gu(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return zh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Jh.tc(new mt(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return gu.tc(s,t)}Vc(e){return vm.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);z(Gn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=Wm();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Wh=class{constructor(){this.Qc=new zu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new zu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PT(){return typeof window<"u"?window:null}function jl(){return typeof document<"u"?document:null}/**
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
 */var Wu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||te.comparator(t.key,n.key):(t,n)=>te.comparator(t.key,n.key),this.keyedMap=Ws(),this.sortedSet=new He(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Qh=class{constructor(){this.Kc=new He(te.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):se(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Ja=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Wu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&pB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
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
 */var Sm=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Rm=class{constructor(){this.queries=ED(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=ce(t),i=s.queries;s.queries=ED(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new W(U.ABORTED,"Firestore shutting down"))}};function ED(){return new Sn(r=>QI(r),pB)}async function CC(r,e){let t=ce(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Sm,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=mC(a,`Initialization of query '${ze(e.query)?Cr(e.query):lu(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&_C(t)}async function EC(r,e){let t=ce(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function xP(r,e){let t=ce(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&_C(t)}function FP(r,e,t){let n=ce(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function _C(r){r.Yc.forEach(e=>{e.next()})}var Pm;(function(r){r.Default="default",r.Cache="cache"})(Pm||(Pm={}));var Qu=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Ja(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Ja.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Pm.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Yh=class{constructor(e){this.key=e}},Xh=class{constructor(e){this.key=e}},Nm=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=Ee(),this.mutatedKeys=Ee(),this.Rl=ze(e)?nm(e):zm(e),this.Al=new Wu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new Qh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,p)=>{let E=s.get(d),g=pT(this.query,p)?p:null,P=!!E&&this.mutatedKeys.has(E.key),F=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),$=!1;E&&g?E.data.isEqual(g.data)?P!==F&&(n.track({type:3,doc:g}),$=!0):this.pl(E,g)||(n.track({type:2,doc:g}),$=!0,(c&&this.Rl(g,c)>0||l&&this.Rl(g,l)<0)&&(o=!0)):!E&&g?(n.track({type:0,doc:g}),$=!0):E&&!g&&(n.track({type:1,doc:E}),$=!0,(c||l)&&(o=!0)),$&&(g?(a=a.add(g),i=F?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(ze(this.query)){let d=[];a.forEach(g=>d.push(g));let p=fT(this.query,d),E=new Wu(nm(this.query));for(let g of p)E=E.add(g);a.forEach(g=>{E.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=E}else{let d=this.yl(this.query);for(;a.size>h;){let p=d==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return ze(e)?Tf(e)?.limit:e.limit||void 0}yl(e){if(ze(e)){let t=Tf(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(ze(e)){let n=Tf(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(E,g){let P=F=>{switch(F){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return se(20277,{Bt:F})}};return P(E)-P(g)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new Ja(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Qh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=Ee(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Xh(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Yh(n))}),t}vl(e){this.Tl=e.cu,this.Il=Ee();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Ja.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},eo="SyncEngine",Om=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},km=class{constructor(e){this.key=e,this.Cl=!1}},xm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Sn(o=>QI(o),pB),this.Ml=new Map,this.Nl=new Set,this.Bl=new He(te.comparator),this.Ll=new Map,this.$l=new Ku,this.Ul={},this.kl=new Map,this.Ql=us.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function LP(r,e,t=!0){let n=DB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await NT(n,e,t,!0),s}async function VP(r,e){let t=DB(r);await NT(t,e,!0,!1)}async function NT(r,e,t,n){let s=await Kh(r.localStore,ze(e)?e:sn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await yC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&wB(r.remoteStore,s),o}async function yC(r,e,t,n,s){r.Kl=(d,p,E)=>(async function(P,F,$,ee){let Q=F.view.dl($);Q.Xa&&(Q=await Em(P.localStore,F.query,!1).then(({documents:T})=>F.view.dl(T,Q)));let ie=ee&&ee.targetChanges.get(F.targetId),_e=ee&&ee.targetMismatches.get(F.targetId)!=null,he=F.view.applyChanges(Q,P.isPrimaryClient,ie,_e);return Fm(P,F.targetId,he.Sl),he.snapshot})(r,d,p,E);let i=await Em(r.localStore,e,!0),a=new Nm(e,i.cu),o=a.dl(i.documents),c=Tu.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Fm(r,t,l.Sl);let h=new Om(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function MP(r,e,t){let n=ce(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!pB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Ka(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&$a(n.remoteStore,s.targetId),za(n,s.targetId)}).catch(ps)):(za(n,s.targetId),await Ka(n.localStore,s.targetId,!0))}async function GP(r,e){let t=ce(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),$a(t.remoteStore,n.targetId))}async function UP(r,e,t){let n=TC(r);try{let s=await(function(a,o){let c=ce(a),l=Ge.now(),h=o.reduce((E,g)=>E.add(g.key),Ee()),d,p;return c.persistence.runTransaction("Locally write mutations","readwrite",E=>{let g=at(),P=Ee();return c.su.getEntries(E,h).next(F=>{g=F,g.forEach(($,ee)=>{ee.isValidDocument()||(P=P.add($))})}).next(()=>c.localDocuments.getOverlayedDocuments(E,g)).next(F=>{d=F;let $=[];for(let ee of o){let Q=zS(ee,d.get(ee.key).overlayedDocument);Q!=null&&$.push(new vn(ee.key,Q,QD(Q.value.mapValue),Ut.exists(!0)))}return c.mutationQueue.addMutationBatch(E,l,$,o)}).next(F=>{p=F;let $=F.applyToLocalDocumentSet(d,P);return c.documentOverlayCache.saveOverlays(E,F.batchId,$)})}).then(()=>({batchId:p.batchId,changes:dI(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new He(me)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await Cs(n,s.changes),await Xa(n.remoteStore)}catch(s){let i=mC(s,"Failed to persist write");t.reject(i)}}async function OT(r,e){let t=ce(r);try{let n=await wP(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(X(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?X(a.Cl,14607):s.removedDocuments.size>0&&(X(a.Cl,42227),a.Cl=!1))}),await Cs(t,n,e)}catch(n){await ps(n)}}function _D(r,e,t){let n=ce(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=ce(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let p of d.zc)p.Zc(o)&&(l=!0)}),l&&_C(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function HP(r,e,t){let n=ce(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new He(te.comparator);a=a.insert(i,bt.newNoDocument(i,fe.min()));let o=Ee().add(i),c=new Pa(fe.min(),new Map,new He(me),a,at(),o);await OT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),IC(n)}else await Ka(n.localStore,e,!1).then(()=>za(n,e,t)).catch(ps)}async function jP(r,e){let t=ce(r),n=e.batch.batchId;try{let s=await yP(t.localStore,e);DC(t,n,null),wC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Cs(t,s)}catch(s){await ps(s)}}async function qP(r,e,t){let n=ce(r);try{let s=await(function(a,o){let c=ce(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(X(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);DC(n,e,t),wC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Cs(n,s)}catch(s){await ps(s)}}function wC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function DC(r,e,t){let n=ce(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function za(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||kT(r,n)})}function kT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&($a(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),IC(r))}function Fm(r,e,t){for(let n of t)n instanceof Yh?(r.$l.addReference(n.key,e),KP(r,n)):n instanceof Xh?(z(eo,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||kT(r,n.key)):se(19791,{Gl:n})}function KP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(z(eo,"New document in limbo: "+t),r.Nl.add(n),IC(r))}function IC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new te(be.fromString(e)),n=r.Ql.next();r.Ll.set(n,new km(t)),r.Bl=r.Bl.insert(t,n),wB(r.remoteStore,new Pi(sn(Ya(t.path)),n,"TargetPurposeLimboResolution",Nt.Lr))}}async function Cs(r,e,t){let n=ce(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=gm.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=ce(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>x.forEach(l,p=>x.forEach(p.Ua,E=>h.persistence.referenceDelegate.addReference(d,p.targetId,E)).next(()=>x.forEach(p.ka,E=>h.persistence.referenceDelegate.removeReference(d,p.targetId,E)))))}catch(d){if(!gs(d))throw d;z(dC,"Failed to update sequence numbers: "+d)}for(let d of l){let p=d.targetId;if(!d.fromCache){let E=h.nu.get(p),g=E.snapshotVersion,P=E.withLastLimboFreeSnapshotVersion(g);h.nu=h.nu.insert(p,P)}}})(n.localStore,i))}async function $P(r,e){let t=ce(r);if(!t.currentUser.isEqual(e)){z(eo,"User change. New user:",e.toKey());let n=await ET(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new W(U.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Cs(t,n.ou)}}function JP(r,e){let t=ce(r),n=t.Ll.get(e);if(n&&n.Cl)return Ee().add(n.key);{let s=Ee(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function zP(r,e){let t=ce(r),n=await Em(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&Fm(t,e.targetId,s.Sl),s}async function WP(r,e){let t=ce(r);return _m(t.localStore,e).then(n=>Cs(t,n))}async function QP(r,e,t,n){let s=ce(r),i=await(function(o,c){let l=ce(o),h=ce(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(p=>p?l.localDocuments.getDocuments(d,p):x.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await Xa(s.remoteStore):t==="acknowledged"||t==="rejected"?(DC(s,e,n||null),wC(s,e),(function(o,c){ce(ce(o).mutationQueue).cs(c)})(s.localStore,e)):se(6720,"Unknown batchState",{jl:t}),await Cs(s,i)):z(eo,"Cannot apply mutation batch with id: "+e)}async function YP(r,e){let t=ce(r);if(DB(t),TC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await yD(t,n.toArray());t.ql=!0,await Im(t.remoteStore,!0);for(let i of s)wB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(za(t,a),Ka(t.localStore,a,!0))),$a(t.remoteStore,a)}),await s,await yD(t,n),(function(a){let o=ce(a);o.Ll.forEach((c,l)=>{$a(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new He(te.comparator)})(t),t.ql=!1,await Im(t.remoteStore,!1)}}async function yD(r,e,t){let n=ce(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await Kh(n.localStore,ze(c[0])?c[0]:sn(c[0]));for(let l of c){let h=n.Ol.get(l),d=await zP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await yT(n.localStore,a);o=await Kh(n.localStore,l),await yC(n,xT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function xT(r){return Br(r)?r:lI(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function XP(r){return(function(t){return ce(ce(t).persistence).La()})(ce(r).localStore)}async function ZP(r,e,t,n){let s=ce(r);if(s.ql)return void z(eo,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(ze(i[0]))switch(mr(i[0])){case"collection_group":case"collection":a=await _m(s.localStore,KI(i[0]));break;case"documents":a=await(function(l,h){let d=ce(l),p=Ee(...bh(h).map(E=>te.fromPath(E)));return d.persistence.runTransaction("Get documents for pipeline","readonly",E=>d.su.getEntries(E,p)).then(E=>E)})(s.localStore,i[0]);break;default:mn(""),a=Ws()}else a=await _m(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Pa.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ve.EMPTY_BYTE_STRING);await Cs(s,a,o);break}case"rejected":await Ka(s.localStore,e,!0),za(s,e,n);break;default:se(64155,t)}}async function eN(r,e,t){let n=DB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){z(eo,"Adding an already active target "+s);continue}let i=await yT(n.localStore,s),a=await Kh(n.localStore,i);await yC(n,xT(i),a.targetId,!1,a.resumeToken),wB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Ka(n.localStore,s,!1).then(()=>{$a(n.remoteStore,s),za(n,s)}).catch(ps)}}function DB(r){let e=ce(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=OT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=JP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=HP.bind(null,e),e.Fl.yr=xP.bind(null,e.eventManager),e.Fl.Wl=FP.bind(null,e.eventManager),e}function TC(r){let e=ce(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=jP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=qP.bind(null,e),e}var ls=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=hB(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return CT(this.persistence,new qh,e.initialUser,this.serializer)}Hl(e){return new $u(Hh.Jo,this.serializer)}zl(e){return new Wh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ls.provider={build:()=>new ls};var Zh=class extends ls{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){X(this.persistence.referenceDelegate instanceof jh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new gh(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new $u(n=>jh.Jo(n,t),this.serializer)}},Yu=class extends ls{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await TC(this.Xl.syncEngine),await Xa(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return CT(this.persistence,new qh,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new gh(n,e.asyncQueue,t)}Zl(e,t){let n=new Am(t,this.persistence);return new bm(e.asyncQueue,n)}Hl(e){let t=BC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new pm(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,PT(),jl(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Wh}},eB=class extends Yu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof mu&&(this.sharedClientState.syncEngine={$c:QP.bind(null,t),Uc:ZP.bind(null,t),kc:eN.bind(null,t),La:XP.bind(null,t),Lc:WP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await YP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=PT();if(!mu.En(t))throw new W(U.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=BC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new mu(t,e.asyncQueue,n,e.clientId,e.initialUser)}},hs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>_D(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=$P.bind(null,this.syncEngine),await Im(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Rm})()}createDatastore(e){let t=hB(e.databaseInfo.databaseId),n=_R(e.databaseInfo);return yR(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new wm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>_D(this.syncEngine,t,0),(function(){return lh.En()?new lh:new op})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new xm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=ce(t);z(Yn,"RemoteStore shutting down."),n.vu.add(5),await ac(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};hs.provider={build:()=>new hs};/**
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
 */var Bs="FirestoreClient",Lm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=mt.UNAUTHENTICATED,this.clientId=Ca.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{z(Bs,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(z(Bs,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new an;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=mC(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Rf(r,e){r.asyncQueue.verifyOperationInProgress(),z(Bs,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await ET(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function wD(r,e){r.asyncQueue.verifyOperationInProgress();let t=await tN(r);z(Bs,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>gD(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>gD(e.remoteStore,s)),r._onlineComponents=e}async function tN(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){z(Bs,"Using user provided OfflineComponentProvider");try{await Rf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===U.FAILED_PRECONDITION||s.code===U.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;mn("Error using user provided cache. Falling back to memory cache: "+t),await Rf(r,new ls)}}else z(Bs,"Using default OfflineComponentProvider"),await Rf(r,new Zh(void 0));return r._offlineComponents}async function FT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(z(Bs,"Using user provided OnlineComponentProvider"),await wD(r,r._uninitializedComponentsProvider._online)):(z(Bs,"Using default OnlineComponentProvider"),await wD(r,new hs))),r._onlineComponents}function nN(r){return FT(r).then(e=>e.syncEngine)}async function tB(r){let e=await FT(r),t=e.eventManager;return t.onListen=LP.bind(null,e.syncEngine),t.onUnlisten=MP.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=VP.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=GP.bind(null,e.syncEngine),t}function LT(r,e,t,n){let s=new Ju(n),i=new Qu(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>CC(await tB(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>EC(await tB(r),i))}}function VT(r,e,t={}){let n=new an;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Ju({next:p=>{h.Lu(),a.enqueueAndForget(()=>EC(i,d));let E=p.docs.has(o);!E&&p.fromCache?l.reject(new W(U.UNAVAILABLE,"Failed to get document because the client is offline.")):E&&p.fromCache&&c&&c.source==="server"?l.reject(new W(U.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new Qu(Ya(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return CC(i,d)})(await tB(r),r.asyncQueue,e,t,n)),n.promise}function MT(r,e,t={}){let n=new an;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Ju({next:p=>{h.Lu(),a.enqueueAndForget(()=>EC(i,d)),p.fromCache&&c.source==="server"?l.reject(new W(U.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new Qu(o instanceof Rp?UR(o):o,h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return CC(i,d)})(await tB(r),r.asyncQueue,e,t,n)),n.promise}function GT(r,e){let t=new an;return r.asyncQueue.enqueueAndForget(async()=>UP(await nN(r),e,t)),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bC=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new rt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new rN(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Ir("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},rN=class extends bC{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nB=class{convertValue(e,t="none"){switch(st(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Wr(e))return this.convertToInt32Value(e.mapValue);if(En(e))return this.convertToDecimal128Value(e.mapValue)}return Ue(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(An(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ii.instance();case 1:return Ti.instance();default:throw se(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return ds(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[fi].arrayValue?.values?.map(n=>Ue(n.doubleValue));return new on(t)}convertToBsonObjectId(e){let t=e.fields?.[pi]?.stringValue??"";return new Na(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ia],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=An(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Jn(Ve.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[fr],n=Number(t?.mapValue?.fields?.[Eu]?.integerValue),s=Number(t?.mapValue?.fields?.[_u]?.integerValue);return new Oa(n,s)}convertToRegexValue(e){let t=e.fields?.[Hn]?.mapValue?.fields?.[wa]?.stringValue??"",n=e.fields?.[Hn]?.mapValue?.fields?.[Da]?.stringValue??"";return new La(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[fs]?.integerValue);return new Fa(t)}convertToDecimal128Value(e){let t=e.fields?.[_r]?.stringValue??"";return new ka(t)}convertGeoPoint(e){return new pr(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=tc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(_a(e));default:return null}}convertTimestamp(e){let t=Er(e);return new Ge(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=be.fromString(e);X(TI(n),9688,{name:e});let s=new zr(n.get(1),n.get(3)),i=new te(n.popFirst(5));return s.isEqual(t)||Xe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AC(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DD="AsyncQueue",rB=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Bh(this,"async_queue_retry"),this.TE=()=>{let n=jl();n&&z(DD,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=jl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=jl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new an;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!gs(e))throw e;z(DD,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Xe("INTERNAL UNHANDLED ERROR: ",ID(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Tm.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&se(47125,{dE:ID(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function ID(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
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
 */var Xn=class extends Zm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new rB,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new rB(e),this._firestoreClient=void 0,await e}}};function vC(r,e,t){t||(t=Jl);let n=$i(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(Dn(i,e))return s;throw new W(U.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new W(U.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<NI)throw new W(U.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Ss(e.host)&&Oc(e.host),n.initialize({options:e,instanceIdentifier:t})}function to(r){if(r._terminated)throw new W(U.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||sN(r),r._firestoreClient}function sN(r){let e=r._freezeSettings(),t=DR(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Lm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function SC(r){if(r._initialized&&!r._terminated)throw new W(U.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new an;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!ts.En())return Promise.resolve();let s=n+mT;await ts.delete(s)})(BC(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function RC(r){return m_(r.app,"firestore",r._databaseId.database),r._delete()}/**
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
 */var Wa=class extends nB{constructor(e){super(),this.firestore=e}convertBytes(e){return new Jn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new rt(this.firestore,null,t)}};/**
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
 */var qr=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},$r=class r extends bC{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new hi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Ir("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new W(U.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};$r._jsonSchemaVersion="firestore/documentSnapshot/1.0",$r._jsonSchema={type:Ze("string",$r._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};var hi=class extends $r{data(e={}){return super.data(e)}},Jr=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new qr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new hi(this._firestore,this._userDataWriter,n.key,n,new qr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new W(U.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{ze(s._snapshot.query)?nm(s._snapshot.query):zm(s.query._query);let c=new hi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new qr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new hi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new qr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:iN(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new W(U.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ca.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function iN(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return se(61501,{type:r})}}/**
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
 */Jr._jsonSchemaVersion="firestore/querySnapshot/1.0",Jr._jsonSchema={type:Ze("string",Jr._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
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
 */function $T(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new W(U.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var oc=class{},NC=class extends oc{};function JT(r,e,...t){let n=[];e instanceof oc&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof OC).length,o=i.filter(c=>c instanceof IB).length;if(a>1||a>0&&o>0)throw new W(U.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var IB=class r extends NC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return WT(e._query,t),new ns(e.firestore,e.converter,cB(e._query,t))}_parse(e){let t=BB(e.firestore);return(function(i,a,o,c,l,h,d){let p;if((function(P,F){if(typeof P=="number"&&isNaN(P)&&F!=="=="&&F!=="!="&&F!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(P===null&&F!=="=="&&F!=="!="&&F!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new W(U.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){HT(d,h);let g=[];for(let P of d)g.push(UT(c,i,P));p={arrayValue:{values:g}}}else p=UT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||HT(d,h),p=LI(o,a,d,h==="in"||h==="not-in");return Te.create(l,h,p)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function zT(r,e,t){let n=e,s=Ir("where",r);return IB._create(s,n,t)}var OC=class r extends oc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Oe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)WT(a,c),a=cB(a,c)})(e._query,t),new ns(e.firestore,e.converter,cB(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function UT(r,e,t){if(typeof(t=$e(t))=="string"){if(t==="")throw new W(U.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Jm(e)&&t.indexOf("/")!==-1)throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(be.fromString(t));if(!te.isDocumentKey(n))throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return gi(r,new te(n))}if(t instanceof rt)return gi(r,t._key);throw new W(U.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Zu(t)}.`)}function HT(r,e){if(!Array.isArray(r)||r.length===0)throw new W(U.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function WT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new W(U.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new W(U.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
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
 */function jT(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var kC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=aN(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function QT(r){return new kC(r)}var xC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=hs.provider,this._offlineComponentProvider={build:t=>new Yu(t,e?.cacheSizeBytes,this.forceOwnership)}}},FC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=hs.provider,this._offlineComponentProvider={build:t=>new eB(t,e?.cacheSizeBytes)}}};function aN(r){return new xC(r?.forceOwnership)}function YT(){return new FC}/**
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
 */var LC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=BB(e)}set(e,t,n){this._verifyNotCommitted();let s=PC(e,this._firestore),i=AC(s.converter,t,n),a=eC(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Ut.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=PC(e,this._firestore),a;return a=typeof(t=$e(t))=="string"||t instanceof zt?FI(this._dataReader,"WriteBatch.update",i._key,t,n,s):xI(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Ut.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=PC(e,this._firestore);return this._mutations=this._mutations.concat(new _i(t._key,Ut.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new W(U.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function PC(r,e){if((r=$e(r)).firestore!==e)throw new W(U.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function VC(r){r=Rn(r,rt);let e=Rn(r.firestore,Xn),t=to(e);return VT(t,r._key).then(n=>eb(e,r,n))}function XT(r){r=Rn(r,ns);let e=Rn(r.firestore,Xn),t=to(e),n=new Wa(e);return $T(r._query),MT(t,r._query).then(s=>new Jr(e,n,r,s))}function MC(r,e,t){r=Rn(r,rt);let n=Rn(r.firestore,Xn),s=AC(r.converter,e,t),i=BB(n);return ZT(n,[eC(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Ut.none())])}function no(r,...e){r=$e(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||jT(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(jT(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof rt)a=Rn(r.firestore,Xn),o=Ya(r._key.path),i={next:l=>{e[n]&&e[n](eb(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Rn(r,ns);a=Rn(l.firestore,Xn),o=l._query;let h=new Wa(a);i={next:d=>{e[n]&&e[n](new Jr(a,h,l,d))},error:e[n+1],complete:e[n+2]},$T(r._query)}let c=to(a);return LT(c,o,s,i)}function ZT(r,e){let t=to(r);return GT(t,e)}function eb(r,e,t){let n=t.docs.get(e._key),s=new Wa(r);return new $r(r,s,e._key,n,new qr(t.hasPendingWrites,t.fromCache),e.converter)}function TB(r){return r=Rn(r,Xn),to(r),new LC(r,e=>ZT(r,e))}/**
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
 */var qT="@firebase/firestore",KT="4.21.0";(function(e,t=!0){TD(Fr),xr(new hn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new Xn(new oh(n.getProvider("auth-internal")),new ch(a,n.getProvider("app-check-internal")),FD(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),In(qT,KT,e),In(qT,KT,"esm2020")})();var ut=r=>document.getElementById(r),ae=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),uc=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),AB=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),xi=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},yt=()=>AB(new Date),cc=(r,e)=>{let t=xi(r);return t.setDate(t.getDate()+e),AB(t)},hc=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],GC=[1,2,3,4,5,6,0],sb=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],bB=r=>{let e=xi(r);return e.getDate()+" "+sb[e.getMonth()].slice(0,3)+" "+e.getFullYear()},lc=r=>hc[xi(r).getDay()]+", "+bB(r),er=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},tb=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},UC=(r,e)=>Math.round((er(e)-er(r))/60*100)/100,Zn=r=>String(Math.round(r*100)/100),Es=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),_s=(r,e)=>(r||"").localeCompare(e||""),nb={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",cuti:"Cuti",batal:"Kelas batal"},rb=["Cuti sakit","Cuti kecemasan","Cuti tahunan","Lain-lain"],HC={masa:"Ketepatan masa",sedia:"Persediaan mengajar",libat:"Penglibatan murid",maju:"Kemajuan murid",komu:"Komunikasi dengan pusat"},oN=[["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["cuti","Cuti & ganti"],["bayar","Bayaran"],["prestasi","Prestasi"]];function ib({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrCuti:new Map,hrSesi:new Map,hrPrestasi:new Map},s={},i={},a="guru",o="aktif",c="",l=yt(),h=yt().slice(0,7),d="",p=null,E=0,g=cc(yt(),-100).slice(0,8)+"01",P=(b,L)=>Wt(r,"data",e,b,L);function F(b){i[b]?.(),s[b]={ok:!1,pend:!1};let L=ms(r,"data",e,b);i[b]=no(b==="hrSesi"?JT(L,zT("tarikh",">=",g)):L,{includeMetadataChanges:!0},N=>{n[b]=new Map(N.docs.map(w=>[w.id,w.data()])),s[b]={ok:!N.metadata.fromCache,pend:N.metadata.hasPendingWrites},Nn()},N=>{s[b]={ok:!1,pend:!1,ralat:N.code},Nn()})}let $=b=>{b<g&&(g=b.slice(0,8)+"01",i.hrSesi&&F("hrSesi"))};function ee(){i.hrGuru||Object.keys(n).forEach(F)}let Q=b=>{ut("hrMsg").textContent=b};function ie(b,L){let N=TB(r);b.forEach(w=>w(N)),L&&Q(L),N.commit().catch(w=>Q(w.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+w.code+"). Cuba lagi."))}function _e(){let b=new Map(t().map(N=>[N.emel,N])),L=[];for(let[N,w]of n.hrGuru){let j=w.emel&&b.get(w.emel);j&&b.delete(w.emel),L.push({...w,id:N,akses:!!j,aktif:j?!!j.aktif:w.aktif!==!1,lengkap:!0})}for(let N of b.values())L.push({id:N.emel,emel:N.emel,nama:N.nama||N.emel,akses:!0,aktif:!!N.aktif,lengkap:!1});return L.sort((N,w)=>_s(N.nama,w.nama))}let he=[],T=b=>he.find(L=>L.id===b),C=b=>T(b)?.nama||(b?"Guru dipadam":"Belum ditugaskan"),I=()=>[...n.hrKelas].map(([b,L])=>({...L,id:b,hari:L.hari||[]})).sort((b,L)=>_s(b.mula,L.mula)||_s(b.nama,L.nama)),S=(b,L)=>[...n.hrCuti.values()].find(N=>N.guru===b&&N.dari<=L&&L<=N.hingga),v=(b,L)=>er(b.mula)<er(L.tamat)&&er(L.mula)<er(b.tamat),k=(b,L)=>b.guru?L.filter(N=>N.id!==b.id&&N.guru===b.guru&&N.hari.some(w=>b.hari.includes(w))&&v(N,b)):[];function D(b,L=I(),N=null){let w=xi(b).getDay(),j=[],V=new Set;N??=[...n.hrSesi].filter(([,pe])=>pe.tarikh===b);let Y=new Map(N),Be=(pe,Ce,Dt)=>{let ln=Ce?.status?Ce:Dt,Ne={id:pe,tarikh:b,kelas:Dt?.id||Ce?.kelas||"",nama:Ce?.status?Ce.nama:Dt.nama,guru:ln.guru||"",mula:ln.mula,tamat:ln.tamat,luar:!!Ce?.luar,ganti:Ce?.ganti||"",tanda:!!Ce?.status};Ne.status=Ce?.status||(S(Ne.guru,b)?"cuti":""),Ne.jam=Ce&&Ce.mula===Ne.mula&&Ce.tamat===Ne.tamat?Ce.jam:UC(Ne.mula,Ne.tamat),Ne.ajar=Ne.status==="hadir"||Ne.status==="lewat"?Ne.guru:Ne.status==="tidak"||Ne.status==="cuti"?Ne.ganti:"",Ne.kadar=Ce?.kadar&&Ce.kadarGuru===Ne.ajar?Ce.kadar:T(Ne.ajar)?.kadar||0,Ne.sen=Ne.ajar?Math.round(Ne.jam*Ne.kadar*100):0,V.add(pe),j.push(Ne)};for(let pe of L)if(pe.hari.includes(w)&&(!pe.sejak||pe.sejak<=b)){let Ce=b+"_"+pe.id;Be(Ce,Y.get(Ce),pe)}for(let[pe,Ce]of N)!V.has(pe)&&Ce.status&&Be(pe,Ce,null);return j.sort((pe,Ce)=>_s(pe.mula,Ce.mula)||_s(pe.nama,Ce.nama))}function ct(b,L){let N=I(),w=new Map,j=[];for(let V of n.hrSesi){let Y=V[1].tarikh;Y>=b&&Y<=L&&(w.get(Y)||w.set(Y,[]).get(Y)).push(V)}for(let V=b;V<=L;V=cc(V,1))j.push(...D(V,N,w.get(V)||[]));return j}function Yt(b,L,N){let w={...b,...L},j=w.status==="hadir"||w.status==="lewat"?w.guru:w.status==="tidak"||w.status==="cuti"?w.ganti:"";!b.tanda&&L.status===void 0&&(w.status="");let V=n.hrSesi.get(b.id),Y=j?V?.kadar&&V.kadarGuru===j?V.kadar:T(j)?.kadar||0:0,Be={tarikh:w.tarikh,kelas:w.kelas,nama:w.nama,guru:w.guru,mula:w.mula,tamat:w.tamat,status:w.status,ganti:w.ganti||"",jam:w.jam,kadar:Y,kadarGuru:Y?j:"",luar:w.luar};return pe=>pe.set(P("hrSesi",b.id),Be)}let ys=(b,L,N=he.filter(w=>w.aktif||w.id===b))=>`<option value="">${L}</option>`+N.map(w=>`<option value="${ae(w.id)}"${w.id===b?" selected":""}>${ae(w.nama)}${w.aktif?"":" (tidak aktif)"}</option>`).join("")+(b&&!T(b)?`<option value="${ae(b)}" selected>Guru dipadam</option>`:"");function pc(b,L){let N=he.filter(w=>w.aktif&&w.id!==b.guru||w.id===b.ganti);return`<select data-ganti="${ae(b.id)}" data-f="ganti${ae(b.id)}" aria-label="Guru ganti untuk ${ae(b.nama)}, ${bB(b.tarikh)}"><option value="">Tiada guru ganti</option>`+N.map(w=>{let j=L.some(Y=>Y.id!==b.id&&v(Y,b)&&(Y.ajar===w.id||!Y.status&&Y.guru===w.id)),V=S(w.id,b.tarikh);return`<option value="${ae(w.id)}"${w.id===b.ganti?" selected":""}>${ae(w.nama)}${V?" (sedang cuti)":j?" (ada kelas lain)":""}</option>`}).join("")+(b.ganti&&!T(b.ganti)?`<option value="${ae(b.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let nr=(b,L)=>`<div class="stat"><b>${b}</b><span>${L}</span></div>`,vt=(b,L="")=>`<span class="htag ${L}">${b}</span>`,rr=b=>tb(b.mula)+" \u2013 "+tb(b.tamat),Pn=b=>`<p class="card">${b}</p>`,gc={guru(){let b=I(),L=he.filter(V=>V.aktif),N=he.length-L.length,w=he.filter(V=>o==="semua"||V.aktif===(o==="aktif")),j=yt();return`<div class="stats">${nr(L.length,"guru aktif")}${nr(N,"guru tidak aktif")}${nr(b.length,"kelas")}${nr(b.filter(V=>!T(V.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([V,Y])=>`<button type="button" data-tapis="${V}" data-f="t${V}" aria-pressed="${o===V}">${Y}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${w.map(V=>{let Y=b.filter(Ce=>Ce.guru===V.id),Be=Y.reduce((Ce,Dt)=>Ce+Dt.hari.length*UC(Dt.mula,Dt.tamat),0),pe=S(V.id,j);return`<article class="hkad"><div class="hkh"><h3>${ae(V.nama)}</h3>${V.aktif?vt("Aktif","ok"):vt("Tidak aktif")}${pe?vt("Cuti hari ini","am"):""}</div>
   <dl><dt>Subjek</dt><dd>${ae(V.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${V.tel?`<a href="tel:${ae(V.tel.replace(/[^\d+]/g,""))}">${ae(V.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${V.kadar?Es(Math.round(V.kadar*100)):"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${Y.length?Y.map(Ce=>ae(Ce.nama)).join(", ")+` <span class="small">(${Zn(Be)} jam seminggu)</span>`:"Belum ditugaskan"}</dd><dt>Akses app</dt><dd>${V.akses?ae(V.emel):"Tiada"}</dd>${V.catatan?`<dt>Catatan</dt><dd>${ae(V.catatan)}</dd>`:""}</dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${ae(V.id)}">${V.lengkap?"Edit":"Lengkapkan maklumat"}</button>${V.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${ae(V.id)}">Tugaskan kelas</button>`:""}<button class="${V.aktif?"del":"btn"}" type="button" data-status="${ae(V.id)}">${V.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${w.length?"":Pn(he.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){let b=I(),L=b.filter(N=>!c||(c==="-"?!T(N.guru)?.aktif:N.guru===c));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${c==="-"?" selected":""}>Kelas perlu guru</option>${he.map(N=>`<option value="${ae(N.id)}"${c===N.id?" selected":""}>${ae(N.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${L.length?`<div class="hminggu">${GC.map(N=>{let w=L.filter(j=>j.hari.includes(N));return`<div class="hhari${w.length?"":" kos"}"><h3>${hc[N]}</h3>${w.map(j=>{let V=T(j.guru),Y=k({...j,hari:[N]},b);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${ae(j.id)}" aria-label="Edit ${ae(j.nama)}, ${hc[N]} ${rr(j)}, ${ae(C(j.guru))}"><span class="small">${rr(j)}</span><b>${ae(j.nama)}</b><span>${ae(C(j.guru))}</span>${j.guru&&!V?.aktif||!j.guru?vt("Perlu guru","me"):""}${Y.length?vt("Bertindih","me"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:Pn(b.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let b=D(l),L=b.filter(w=>!w.status&&T(w.guru)?.aktif).length,N=l>yt();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${l}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${l!==yt()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${lc(l)}</h2>${N&&b.length?'<p class="small">Tarikh ini belum tiba. Guru ganti boleh dipilih awal bagi guru yang cuti.</p>':""}
  ${L&&!N?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${L} yang belum ditanda sebagai hadir</button></div>`:""}
  ${b.map(w=>`<article class="hrow"><div class="hinfo"><span class="small">${rr(w)}</span><b>${ae(w.nama)}</b><span>${ae(C(w.guru))} ${w.luar?vt("Luar jadual"):""}${!w.tanda&&w.status==="cuti"?vt("Dalam senarai cuti","am"):""}${!w.tanda&&!T(w.guru)?.aktif?vt("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${ae(C(w.guru))} untuk ${ae(w.nama)}">${Object.entries(nb).map(([j,V])=>`<button type="button" data-tanda="${j}" data-s="${ae(w.id)}" data-f="${j+ae(w.id)}" aria-pressed="${w.status===j}"${N&&j!=="cuti"&&j!=="batal"?" disabled":""}>${V}</button>`).join("")}</div>
   <div class="hlagi">${w.status==="tidak"||w.status==="cuti"?`<div><span class="lbl">Guru ganti</span>${pc(w,b)}</div>`:""}${w.ajar?`<div class="hjam"><label class="lbl" for="j${ae(w.id)}">Jam dibayar</label><input id="j${ae(w.id)}" data-jam="${ae(w.id)}" data-f="j${ae(w.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${Zn(w.jam)}"></div><p class="small">${ae(C(w.ajar))}: ${w.kadar?`${Zn(w.jam)} jam \xD7 ${Es(Math.round(w.kadar*100))} = <b>${Es(w.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||Pn("Tiada kelas dalam jadual pada hari ini.")}`},cuti(){let b=yt(),L=[...n.hrCuti].map(([V,Y])=>({...Y,id:V})).sort((V,Y)=>_s(Y.dari,V.dari)),N=L.filter(V=>V.hingga>=b).reverse(),w=L.filter(V=>V.hingga<b),j=(V,Y)=>{let Be=Math.round((xi(V.hingga)-xi(V.dari))/864e5)+1,pe=[];if(Y){let Ce=V.dari<b?b:V.dari,Dt=cc(Ce,59),ln=V.hingga<Dt?V.hingga:Dt,Ne=ct(Ce,ln);pe=Ne.filter(Ke=>Ke.guru===V.guru&&Ke.status==="cuti").map(Ke=>[Ke,Ne.filter(Vi=>Vi.tarikh===Ke.tarikh)])}return`<article class="hkad"><div class="hkh"><h3>${ae(C(V.guru))}</h3>${vt(ae(V.jenis),"am")}${V.dari<=b&&b<=V.hingga?vt("Sedang cuti","me"):""}</div><p>${lc(V.dari)}${Be>1?" hingga "+lc(V.hingga):""} <span class="small">(${Be} hari)</span></p>${V.sebab?`<p class="small">${ae(V.sebab)}</p>`:""}
   ${Y?`<h4>Kelas ganti</h4>${pe.map(([Ce,Dt])=>`<div class="hganti"><div><b>${ae(Ce.nama)}</b><div class="small">${lc(Ce.tarikh)}, ${rr(Ce)}</div></div>${pc(Ce,Dt)}</div>`).join("")||'<p class="small">Tiada kelas terlibat.</p>'}`:""}
   <div class="acts"><button class="btn alt" type="button" data-borang="cuti" data-id="${ae(V.id)}">Edit</button><button class="del" type="button" data-padam="hrCuti" data-id="${ae(V.id)}">Padam</button></div></article>`};return`<div class="hbar"><h2 class="hh2">Cuti semasa dan akan datang</h2><button class="btn" type="button" data-borang="cuti">Rekod cuti</button></div>${N.length?`<div class="hgrid">${N.map(V=>j(V,!0)).join("")}</div>`:Pn("Tiada guru bercuti.")}
  ${w.length?`<h2 class="hh2" style="margin-top:28px">Cuti lepas</h2><div class="hgrid">${w.map(V=>j(V,!1)).join("")}</div>`:""}`},bayar(){let{L:b,baki:L}=Ar(),N=[],w=new Date;for(let V=0;V<24;V++){let Y=new Date(w.getFullYear(),w.getMonth()-V,1);N.push(AB(Y).slice(0,7))}let j=b.reduce((V,Y)=>[V[0]+Y.n,V[1]+Y.jam,V[2]+Y.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${N.map(V=>`<option value="${V}"${V===h?" selected":""}>${ws(V)}</option>`).join("")}</select></div>${b.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${L?`<p class="card"><b>${L} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${b.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${b.map(V=>`<tr><td><b>${ae(C(V.id))}</b></td><td>${V.n}</td><td>${V.ganti}</td><td>${Zn(V.jam)}</td><td><b>${Es(V.sen)}</b>${V.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${ae(V.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${j[0]}</td><td>${b.reduce((V,Y)=>V+Y.ganti,0)}</td><td>${Zn(j[1])}</td><td><b>${Es(j[2])}</b></td><td></td></tr></tfoot></table>`:Pn("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam dibayar \xD7 kadar sejam guru yang mengajar. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let b=yt(),L=ct(cc(b,-89),b),N=[...n.hrPrestasi].map(([Y,Be])=>({...Be,id:Y})).sort((Y,Be)=>_s(Be.tarikh,Y.tarikh)),w=he.filter(Y=>Y.aktif),j=(Y,Be)=>Be?Math.round(Y/Be*100)+"%":"\u2013",V=N.filter(Y=>!d||Y.guru===d);return`<div class="hbar"><h2 class="hh2">Ringkasan 90 hari lepas</h2><button class="btn" type="button" data-borang="prestasi">Tambah penilaian</button></div>
  ${w.length?`<table class="stack"><thead><tr><th>Guru</th><th>Kehadiran</th><th>Tepat masa</th><th>Jam mengajar</th><th>Kelas ganti diambil</th><th>Penilaian terkini</th></tr></thead><tbody>${w.map(Y=>{let Be=L.filter(Ke=>Ke.guru===Y.id),pe=Be.filter(Ke=>Ke.status==="hadir").length,Ce=Be.filter(Ke=>Ke.status==="lewat").length,Dt=Be.filter(Ke=>Ke.status==="tidak").length,ln=L.filter(Ke=>Ke.ajar===Y.id),Ne=N.find(Ke=>Ke.guru===Y.id);return`<tr><td><b>${ae(Y.nama)}</b></td><td>${j(pe+Ce,pe+Ce+Dt)}</td><td>${j(pe,pe+Ce)}</td><td>${Zn(ln.reduce((Ke,Vi)=>Ke+Vi.jam,0))}</td><td>${ln.filter(Ke=>Ke.guru!==Y.id).length}</td><td>${Ne?uo(Ne)+" / 5":"Belum dinilai"}</td></tr>`}).join("")}</tbody></table><p class="small">Cuti dan kelas batal tidak menjejaskan peratus kehadiran.</p>`:Pn("Belum ada guru aktif.")}
  <div class="hbar" style="margin-top:28px"><h2 class="hh2">Rekod penilaian</h2><div class="hsel"><label class="lbl" for="hpG">Guru</label><select id="hpG" data-f="hpG">${ys(d,"Semua guru",he)}</select></div></div>
  ${V.length?`<div class="hgrid">${V.map(Y=>`<article class="hkad"><div class="hkh"><h3>${ae(C(Y.guru))}</h3>${vt(uo(Y)+" / 5","ok")}</div><p class="small">${bB(Y.tarikh)}</p><dl class="hn">${Object.entries(HC).map(([Be,pe])=>`<dt>${pe}</dt><dd>${Y.nilai?.[Be]||"\u2013"} / 5</dd>`).join("")}</dl>${Y.catatan?`<p style="white-space:pre-line">${ae(Y.catatan)}</p>`:""}<div class="acts"><button class="btn alt" type="button" data-borang="prestasi" data-id="${ae(Y.id)}">Edit</button><button class="del" type="button" data-padam="hrPrestasi" data-id="${ae(Y.id)}">Padam</button></div></article>`).join("")}</div>`:Pn("Belum ada penilaian.")}`}},uo=b=>{let L=Object.values(b.nilai||{}).filter(Boolean);return L.length?(L.reduce((N,w)=>N+w,0)/L.length).toFixed(1):"\u2013"},ws=b=>sb[+b.slice(5)-1]+" "+b.slice(0,4);function Ar(){let b=yt(),L=h+"-01",N=xi(L),w=AB(new Date(N.getFullYear(),N.getMonth()+1,0)),j=ct(L,w<b?w:b),V=new Map;for(let Be of j)if(Be.ajar){let pe=V.get(Be.ajar)||V.set(Be.ajar,{id:Be.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(Be.ajar);pe.n++,pe.jam+=Be.jam,pe.sen+=Be.sen,Be.ajar!==Be.guru&&pe.ganti++,Be.kadar||pe.tiada++,pe.S.push(Be)}let Y=j.filter(Be=>!Be.status&&Be.tarikh<b);return{L:[...V.values()].sort((Be,pe)=>_s(C(Be.id),C(pe.id))),baki:Y.length,pertama:Y[0]?.tarikh}}let Nn=()=>{clearTimeout(E),E=setTimeout(Lt,30)};function Lt(){if(ut("guru").hidden)return;he=_e();let b=Object.values(s).find(w=>w.ralat),L=Object.values(s).some(w=>!w.ok);ut("hrStat").textContent=b?"Data guru tidak dapat dibaca ("+b.ralat+"). Buka semula app.":L?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",ut("hrTab").innerHTML=oN.map(([w,j])=>`<button type="button" data-papar="${w}" data-f="p${w}" aria-pressed="${a===w}">${j}</button>`).join("");let N=document.activeElement?.dataset?.f;ut("hrIsi").innerHTML=gc[a](),N&&[...document.querySelectorAll("#guru [data-f]")].find(w=>w.dataset.f===N)?.focus({preventScroll:!0})}let Pe=(b,L,N,w="")=>`<div class="${w}"><label class="lbl" for="${b}">${L}</label>${N}</div>`,mc=b=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${GC.map(L=>`<label><input type="checkbox" name="hari" value="${L}"${b.includes(L)?" checked":""}><span>${hc[L]}</span></label>`).join("")}</fieldset>`;function sr(b,L,N,w=""){p=N,ut("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${b}</h2><div class="grid2">${L}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${N?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${N?"Batal":"Tutup"}</button>${w}</div></form>`,ut("hrDlg").open||ut("hrDlg").showModal()}let ke=b=>ut(b).value.trim(),co={guru(b){let L=T(b)||{aktif:!0},N=b&&L.lengkap&&!L.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrCuti.values(),...n.hrPrestasi.values()].some(w=>w.guru===b||w.ganti===b);sr(b?"Maklumat guru":"Tambah guru",Pe("fN","Nama guru",`<input id="fN" required maxlength="60" value="${ae(L.nama)}">`,"full")+Pe("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${ae(L.tel)}" placeholder="Contoh: 0123456789">`)+Pe("fK","Kadar bayaran sejam (RM)",`<input id="fK" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${L.kadar||""}" placeholder="Contoh: 25">`)+Pe("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${ae(L.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+Pe("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${ae(L.mula)}">`)+Pe("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${ae(L.emel)}"${L.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(L.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app untuk merekod bacaan muridnya</span></label>')+Pe("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${ae(L.catatan)}</textarea>`,"full"),()=>{let w=ke("fN"),j=ke("fE").toLowerCase(),V=!!ut("fA")?.checked;if(!w)return"Isi nama guru.";if(j&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(j))return"E-mel tidak lengkap.";if(V&&!j)return"Isi e-mel Google untuk membenarkan log masuk.";if(j&&he.some(pe=>pe.id!==b&&pe.emel===j))return"E-mel ini sudah digunakan oleh guru lain.";if(V&&j===e)return"Ini akaun utama. Ia sudah ada akses.";let Y={nama:w,tel:ke("fT"),kadar:Math.round((+ke("fK")||0)*100)/100,subjek:ke("fS"),mula:ke("fM"),emel:j,catatan:ke("fC"),aktif:L.aktif},Be=[pe=>pe.set(P("hrGuru",b||uc()),Y)];(V||L.akses&&w!==L.nama)&&Be.push(pe=>pe.set(Wt(r,"guru",j),{nama:w,aktif:L.aktif})),ie(Be,`Maklumat ${w} disimpan.`+(V?` Hantar pautan app, dan minta log masuk dengan ${j}.`:"")),b||(o="aktif")},N?`<button class="del" type="button" data-padam="hrGuru" data-id="${ae(b)}">Padam guru</button>`:"")},tugas(b){let L=T(b),N=I();if(!N.length){co.kelas("",b);return}sr("Tugaskan kelas kepada "+ae(L.nama),`<fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${N.map(w=>`<label class="hcek"><input type="checkbox" name="kls" value="${ae(w.id)}"${w.guru===b?" checked":""}><span><b>${ae(w.nama)}</b><br><span class="small">${GC.filter(j=>w.hari.includes(j)).map(j=>hc[j]).join(", ")}, ${rr(w)}${w.guru===b?"":" \xB7 kini: "+ae(C(w.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${ae(b)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let w=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(Y=>Y.value)),j=N.filter(Y=>w.has(Y.id)!==(Y.guru===b)),V=N.map(Y=>({...Y,guru:w.has(Y.id)?b:Y.guru===b?"":Y.guru}));for(let Y of V)if(Y.guru===b){let Be=k(Y,V)[0];if(Be)return`Masa bertindih: ${Y.nama} dan ${Be.nama}.`}j.length&&ie(j.map(Y=>Be=>Be.update(P("hrKelas",Y.id),{guru:w.has(Y.id)?b:""})),`Tugasan kelas ${L.nama} dikemas kini.`)})},kelas(b,L=""){let N=I().find(w=>w.id===b)||{hari:[],guru:L||(c==="-"?"":c),mula:"20:00",tamat:"21:00",sejak:yt()};sr(b?"Edit kelas":"Tambah kelas",Pe("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${ae(N.nama)}" placeholder="Contoh: Phonics A">`,"full")+Pe("fG","Guru",`<select id="fG">${ys(N.guru,"Belum ditugaskan")}</select>`,"full")+mc(N.hari)+Pe("fM","Masa mula",`<input id="fM" type="time" required value="${N.mula}">`)+Pe("fT","Masa tamat",`<input id="fT" type="time" required value="${N.tamat}">`)+Pe("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${ae(N.sejak)}">`)+(b?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let w={nama:ke("fN"),guru:ke("fG"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(V=>+V.value),mula:ke("fM"),tamat:ke("fT"),sejak:ke("fS")};if(!w.nama)return"Isi nama kelas.";if(!w.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(er(w.tamat)<=er(w.mula))return"Masa tamat mesti selepas masa mula.";let j=k({...w,id:b},I())[0];if(j)return`${C(w.guru)} sudah ada kelas ${j.nama} pada masa ini (${rr(j)}).`;ie([V=>V.set(P("hrKelas",b||uc()),w)],`Kelas ${w.nama} disimpan.`),c="",a="jadual"},b?`<button class="del" type="button" data-padam="hrKelas" data-id="${ae(b)}">Padam kelas</button>`:"")},luar(){sr("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+Pe("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+Pe("fG","Guru yang mengajar",`<select id="fG" required>${ys("","Pilih guru")}</select>`,"full")+Pe("fD","Tarikh",`<input id="fD" type="date" required max="${yt()}" value="${l>yt()?yt():l}">`,"full")+Pe("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+Pe("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let b=ke("fD"),L=ke("fM"),N=ke("fT"),w=ke("fG");if(!ke("fN")||!w||!b)return"Lengkapkan semua maklumat.";if(b>yt())return"Pilih hari ini atau tarikh yang sudah lepas.";if(er(N)<=er(L))return"Masa tamat mesti selepas masa mula.";$(b);let j={id:b+"_x"+uc(),tarikh:b,kelas:"",nama:ke("fN"),guru:w,mula:L,tamat:N,luar:!0,ganti:"",jam:UC(L,N)};ie([Yt(j,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),l=b})},cuti(b){let L=n.hrCuti.get(b)||{dari:yt(),hingga:yt(),jenis:rb[0]};sr(b?"Edit cuti":"Rekod cuti",Pe("fG","Guru",`<select id="fG" required>${ys(L.guru||"","Pilih guru")}</select>`,"full")+Pe("fD","Dari",`<input id="fD" type="date" required value="${L.dari}">`)+Pe("fH","Hingga",`<input id="fH" type="date" required value="${L.hingga}">`)+Pe("fJ","Jenis cuti",`<select id="fJ">${rb.map(N=>`<option${N===L.jenis?" selected":""}>${N}</option>`).join("")}</select>`,"full")+Pe("fS","Sebab (pilihan)",`<input id="fS" maxlength="200" value="${ae(L.sebab)}">`,"full"),()=>{let N={guru:ke("fG"),dari:ke("fD"),hingga:ke("fH"),jenis:ke("fJ"),sebab:ke("fS")};if(!N.guru)return"Pilih guru.";if(N.hingga<N.dari)return'Tarikh "Hingga" mesti sama atau selepas "Dari".';if([...n.hrCuti].some(([w,j])=>w!==b&&j.guru===N.guru&&j.dari<=N.hingga&&N.dari<=j.hingga))return"Guru ini sudah ada rekod cuti pada tarikh tersebut.";ie([w=>w.set(P("hrCuti",b||uc()),N)],`Cuti ${C(N.guru)} disimpan. Pilih guru ganti bagi kelas yang terlibat.`)})},prestasi(b){let L=n.hrPrestasi.get(b)||{tarikh:yt(),guru:d,nilai:{}};sr(b?"Edit penilaian":"Tambah penilaian",Pe("fG","Guru",`<select id="fG" required>${ys(L.guru||"","Pilih guru")}</select>`)+Pe("fD","Tarikh",`<input id="fD" type="date" required value="${L.tarikh}">`)+Object.entries(HC).map(([N,w])=>Pe("fn_"+N,w,`<select id="fn_${N}" required><option value="">Pilih</option>${[[5,"Cemerlang"],[4,"Baik"],[3,"Memuaskan"],[2,"Perlu dibaiki"],[1,"Lemah"]].map(([j,V])=>`<option value="${j}"${L.nilai?.[N]===j?" selected":""}>${j} \u2013 ${V}</option>`).join("")}</select>`)).join("")+Pe("fC","Catatan (pilihan)",`<textarea id="fC" rows="3" maxlength="1000">${ae(L.catatan)}</textarea>`,"full"),()=>{let N={guru:ke("fG"),tarikh:ke("fD"),nilai:Object.fromEntries(Object.keys(HC).map(w=>[w,+ke("fn_"+w)])),catatan:ke("fC")};if(!N.guru)return"Pilih guru.";ie([w=>w.set(P("hrPrestasi",b||uc()),N)],`Penilaian ${C(N.guru)} disimpan.`)})}};ut("hrDlg").addEventListener("submit",b=>{b.preventDefault();let L=p?.();if(L){ut("hrErr").textContent=L;return}ut("hrDlg").close(),Nn()});let Ds=b=>D(b.slice(0,10)).find(L=>L.id===b),Fi=(b,L)=>b.dataset.sure?!0:(b.dataset.sure=1,b.textContent=L,!1);function NB(){let b=j=>{let V=String(j??"");return/^[=+\-@\t\r]/.test(V)&&(V="'"+V),'"'+V.replace(/"/g,'""')+'"'},{L}=Ar(),N=[["Guru","Tarikh","Kelas","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)"]];for(let j of L){for(let V of j.S)N.push([C(j.id),V.tarikh,V.nama,V.mula+" - "+V.tamat,V.ajar!==V.guru?"Ya, ganti "+C(V.guru):"",Zn(V.jam),V.kadar.toFixed(2),(V.sen/100).toFixed(2)]);N.push([C(j.id),"JUMLAH","","","",Zn(j.jam),"",(j.sen/100).toFixed(2)])}let w=document.createElement("a");w.href=URL.createObjectURL(new Blob(["\uFEFF"+N.map(j=>j.map(b).join(",")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),w.download=`bayaran-guru-${h}.csv`,document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(w.href),6e4)}ut("guru").addEventListener("click",b=>{let L=b.target.closest("button");if(!L||L.type==="submit")return;let N=L.dataset;if("tutup"in N){ut("hrDlg").close();return}if(N.borang){co[N.borang](N.id||"",N.g);return}if(N.papar){a=N.papar,Q(""),Lt();return}if(N.tapis){o=N.tapis,Lt();return}if(N.hari){l=N.hari==="0"?yt():cc(l,+N.hari),$(l),Q(""),Lt();return}if(N.status){let w=T(N.status);if(w.aktif&&!Fi(L,w.akses?"Pasti? Akses app juga dihentikan":"Pasti nyahaktifkan?"))return;let j=[],V=!w.aktif;w.lengkap&&j.push(Be=>Be.update(P("hrGuru",w.id),{aktif:V})),w.akses&&j.push(Be=>Be.set(Wt(r,"guru",w.emel),{nama:w.nama,aktif:V}));let Y=I().filter(Be=>Be.guru===w.id).length;ie(j,V?`${w.nama} kini aktif.`:`${w.nama} kini tidak aktif.`+(Y?` ${Y} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(N.padam){if(!Fi(L,"Pasti padam?"))return;ie([w=>w.delete(P(N.padam,N.id))],"Rekod dipadam."),ut("hrDlg").open&&ut("hrDlg").close();return}if(N.tanda){let w=Ds(N.s);if(!w)return;if(!w.tanda&&w.status===N.tanda){Q("Guru ini dalam senarai cuti. Ubah rekodnya di Cuti & ganti.");return}let j=w.tanda&&w.status===N.tanda;if(j&&w.luar){if(!Fi(L,"Padam sesi ini?"))return;ie([V=>V.delete(P("hrSesi",w.id))],"Sesi luar jadual dipadam.");return}if(!w.guru&&(N.tanda==="hadir"||N.tanda==="lewat")){Q("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}ie([Yt(w,{status:j?"":N.tanda})],j?`Tanda untuk ${w.nama} dibuang.`:`${w.nama}: ${nb[N.tanda]}.`);return}if(L.id==="hSemua"){let w=D(l).filter(j=>!j.status&&T(j.guru)?.aktif);w.length&&ie(w.map(j=>Yt(j,{status:"hadir"})),`${w.length} sesi ditanda hadir.`);return}if(L.id==="hBaki"){let w=Ar().pertama;w&&(l=w,a="hadir",Lt());return}if(L.id==="hCsv"){NB();return}if(N.butir){let w=Ar().L.find(j=>j.id===N.butir);w&&sr(`${ae(C(w.id))}, ${ws(h)}`,`<div class="full">${w.S.map(j=>`<div class="hganti"><div><b>${ae(j.nama)}</b><div class="small">${lc(j.tarikh)}, ${rr(j)}${j.ajar!==j.guru?" \xB7 ganti "+ae(C(j.guru)):""}</div></div><div class="hka"><b>${Es(j.sen)}</b><div class="small">${Zn(j.jam)} jam \xD7 ${Es(Math.round(j.kadar*100))}</div></div></div>`).join("")}<div class="hganti"><b>Jumlah (${Zn(w.jam)} jam)</b><b>${Es(w.sen)}</b></div></div>`,null)}}),ut("guru").addEventListener("change",b=>{let L=b.target,N=L.dataset;if(L.id==="hjG")c=L.value,Lt();else if(L.id==="hpG")d=L.value,Lt();else if(L.id==="hbB")h=L.value,$(h+"-01"),Lt();else if(L.id==="hhT")L.value&&(l=L.value,$(l),Q(""),Lt());else if(N.ganti){let w=Ds(N.ganti);w&&ie([Yt(w,{ganti:L.value})],L.value?`${C(L.value)} menggantikan ${w.nama} pada ${bB(w.tarikh)}.`:`Guru ganti untuk ${w.nama} dibuang.`)}else if(N.jam){let w=Ds(N.jam),j=parseFloat(L.value);if(!w||!(j>=0&&j<=24)){Q("Jam mesti antara 0 hingga 24."),Lt();return}ie([Yt(w,{jam:Math.round(j*100)/100})],`Jam dibayar untuk ${w.nama} disimpan.`)}});let Li=()=>{ut("guru").hidden||(ee(),Lt())};return addEventListener("hashchange",()=>setTimeout(Li)),addEventListener("online",Nn),addEventListener("offline",Nn),{tengok:Li,lukis:Nn,pend:()=>Object.values(s).some(b=>b.pend),henti(){Object.values(i).forEach(b=>b());for(let b in i)delete i[b]}}}var uN={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},hb=Cd(uN),$C=Zd(hb),Ft=vC(hb,{localCache:QT({tabManager:YT()})}),Qt=self.APP,De=r=>document.getElementById(r),Bc=document.documentElement,ro=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),un={get(r){try{return JSON.parse(localStorage.getItem("rekodAwan_"+r))}catch{return null}},set(r,e){try{localStorage.setItem("rekodAwan_"+r,JSON.stringify(e))}catch{}}},yn=r=>Array.isArray(r)?"["+r.map(yn)+"]":r&&typeof r=="object"?"{"+Object.keys(r).sort().filter(e=>r[e]!==void 0).map(e=>JSON.stringify(e)+":"+yn(r[e]))+"}":JSON.stringify(r??null),jC=r=>JSON.parse(JSON.stringify(r)),tr="*",qe="",dc="",wn=!1,We="",cn=[],vB=null,so=null,wt=new Map;function io(r,{login:e=!1,out:t=!1,again:n=!1}={}){Bc.removeAttribute("data-masuk"),De("gTxt").textContent=r,De("gIn").hidden=!e,De("gOut").hidden=!t,De("gAgain").hidden=!n}var cN={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};De("gIn").onclick=async()=>{De("gErr").textContent="";try{{let r=new Ls;r.setCustomParameters({prompt:"select_account"}),await Xd($C,r)}}catch(r){De("gErr").textContent=cN[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};De("gAgain").onclick=()=>location.reload();async function lN(){if(([...wt.values()].some(r=>r.pend)||QC||so?.pend())&&!De("outBtn").dataset.sure){De("outBtn").dataset.sure=1,De("outMsg").textContent="Ada rekod yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan sekali lagi untuk keluar dan membuang rekod itu.";return}for(let r of[...wt.keys()])JC(r);vB?.(),SB?.(),so?.henti();for(let r of["saya","ruang","siap","pindah"])try{localStorage.removeItem("rekodAwan_"+r)}catch{}await Wd($C);try{await RC(Ft),await SC(Ft)}catch{}location.reload()}De("gOut").onclick=De("outBtn").onclick=lN;async function Bb(){try{return await VC(Wt(Ft,"sistem","utama")).then(r=>{if(r.metadata.fromCache)throw{code:"unavailable"}}),"utama"}catch(r){if(r.code!=="permission-denied")throw r}try{let r=await VC(Wt(Ft,"guru",qe));if(r.metadata.fromCache)throw{code:"unavailable"};return r.exists()&&r.data().aktif===!0?(dc=r.data().nama||"","guru"):"tiada"}catch(r){if(r.code==="permission-denied")return"peraturan";throw r}}function db(r){for(let e of[...wt.keys()])JC(e);vB?.(),SB?.(),so?.henti(),vB=SB=null,un.set("saya",null),io(r==="peraturan"?"Pangkalan data belum dibuka. Pentadbir perlu menampal peraturan akses di Firebase (Firestore \u203A Rules).":`${qe} belum dibenarkan. Beri e-mel ini kepada pentadbir pusat untuk ditambah, kemudian tekan "Cuba lagi".`,{out:!0,again:!0})}zd($C,async r=>{if(!r){io("Log masuk dengan akaun Google yang didaftarkan oleh pusat.",{login:!0});return}qe=(r.email||"").toLowerCase();let e=un.get("saya"),t=e&&e.me===qe;t?(dc=e.nama,lb(e.p)):io("Menyemak akses\u2026",{out:!0});try{let n=await Bb();if(n!=="utama"&&n!=="guru"){db(n);return}un.set("saya",{me:qe,p:n,nama:dc}),t?n==="utama"!==wn&&location.reload():lb(n)}catch{t||io('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});function JC(r){wt.get(r)?.un.forEach(e=>e()),wt.delete(r)}function fb(r){if(wt.has(r))return;let e={tet:new Map,murid:new Map,pend:!1,un:[]},t={};wt.set(r,e);let n=(un.get("siap")||[]).includes(r);for(let s of["tet","murid"])e.un.push(no(ms(Ft,"data",r,s),{includeMetadataChanges:!0},i=>{if(e[s]=new Map(i.docs.map(a=>[a.id,a.data()])),t[s]={ok:n||!i.metadata.fromCache,pend:i.metadata.hasPendingWrites},e.pend=!!(t.tet?.pend||t.murid?.pend),t.tet?.ok&&t.murid?.ok&&!e.siap&&(e.siap=!0),t.tet&&t.murid&&!i.metadata.fromCache){let a=un.get("siap")||[];a.includes(r)||un.set("siap",[...a,r])}zC()},i=>{i.code==="permission-denied"?Bb().then(a=>{a!=="utama"&&a!=="guru"&&db(a)}).catch(()=>{}):De("status").textContent="Ralat sambungan. Buka semula app."}))}var ab=0,zC=()=>{clearTimeout(ab),ab=setTimeout(pN,60)};function hN(r){let e=wt.get(r),t={...e.tet.get("utama")||{},p:{}},n=i=>t.p[i]??={k12:1,k2:1,students:[],logs:[]};for(let[i,a]of e.tet)i.startsWith("p_")&&Object.assign(n(i.slice(2)),a);let s=[...e.murid.values()].filter(i=>i.s&&i.p).sort((i,a)=>(i.o||0)-(a.o||0));for(let i of s){let a=n(i.p);a.students.push(i.s),a.logs.push(...Object.values(i.r||{}))}for(let i in t.p)t.p[i].logs.sort((a,o)=>(a.o||0)-(o.o||0));return t}var ao=new Map,WC=!1,QC=!1,SB=null,PB=r=>{let e=Qt.clean(hN(r));if(wn){let t=ao.get(r)||{};for(let n of Object.values(e.p))for(let s of n.students){let i=t[s.id];i&&(s.parent=i.parent||s.parent,s.phone=i.phone||s.phone)}}return e},qC=r=>wn?{...r,parent:"",phone:""}:r,pb=r=>Wt(Ft,"data",qe,"penjaga",r);function BN(){let r=(un.get("siap")||[]).includes("penjaga");SB=no(ms(Ft,"data",qe,"penjaga"),{includeMetadataChanges:!0},e=>{if(ao=new Map(e.docs.map(t=>[t.id,t.data().m||{}])),QC=e.metadata.hasPendingWrites,(r||!e.metadata.fromCache)&&(WC=!0),!e.metadata.fromCache){let t=un.get("siap")||[];t.includes("penjaga")||un.set("siap",[...t,"penjaga"]),mb()}zC()},()=>{})}function gb(r,e){let t=ao.get(r)||{},n={},s=[];for(let[i,a]of e){let o=a.s;if(!a.p||!o?.id||!(o.parent||o.phone))continue;let c=n[o.id]||t[o.id]||{};n[o.id]={parent:c.parent||o.parent||"",phone:c.phone||o.phone||""},s.push(l=>l.set(Wt(Ft,"data",r,"murid",i),{s:{parent:"",phone:""}},{mergeFields:[new zt("s","parent"),new zt("s","phone")]})),e.set(i,{...a,s:{...o,parent:"",phone:""}})}s.length&&(ao.set(r,{...t,...n}),s.unshift(i=>i.set(pb(r),{m:n},{mergeFields:Object.keys(n).map(a=>new zt("m",a))})),Cb(s))}var KC=!1;async function mb(){if(!(KC||!WC||!cn.length)){KC=!0;try{for(let r of cn){let e=un.get("pindah")||[];if(e.includes(r.emel))continue;let t=await XT(ms(Ft,"data",r.emel,"murid"));if(t.metadata.fromCache)break;gb(r.emel,new Map(t.docs.map(n=>[n.id,n.data()]))),un.set("pindah",[...e,r.emel])}}catch{}KC=!1}}function Cb(r){for(let e=0;e<r.length;e+=200){let t=TB(Ft);r.slice(e,e+200).forEach(n=>n(t)),t.commit().catch(n=>{De("status").textContent=n.code==="permission-denied"?"Rekod ditolak: akses akaun ini telah berubah.":"Rekod tidak dapat dihantar ("+n.code+")."})}}function RB(r){let e=new Map;e.set("tet/utama",{teacher:r.teacher||"",school:r.school||"",cp:r.cp||[],since:r.since||null});for(let t in r.p||{}){let{students:n=[],logs:s=[],...i}=r.p[t];e.set("tet/p_"+t,{classes:i.classes||[],mats:i.mats||[],jad:i.jad||[],k12:i.k12?1:0,k2:i.k2?1:0});let a={};for(let o of s)(a[o.sid]??={})[o.id]=o;for(let o of n)e.set("murid/"+encodeURIComponent(t+"__"+o.id),{p:t,s:o,r:a[o.id]||{}})}return e}function dN(){let r={cp:[],p:{}};return[...wt.keys()].forEach((e,t)=>{let n=PB(e),s=YC(e),i=a=>a?a+" \xB7 "+s:"";r.cp.push(...n.cp);for(let a in n.p){let o=n.p[a],c=r.p[a]??={k12:1,k2:1,classes:[],mats:[],jad:[],students:[],logs:[]};c.classes.push(...(o.classes||[]).map(i)),c.jad.push(...(o.jad||[]).map(l=>({...l,c:i(l.c)})));for(let l of o.mats||[])c.mats.includes(l)||c.mats.push(l);for(let l of o.students)c.students.push({...l,id:t+"~"+l.id,cls:i(l.cls)});for(let l of o.logs)c.logs.push({...l,id:t+"~"+l.id,sid:t+"~"+l.sid})}}),Qt.clean(r)}var YC=r=>r===qe&&wn?"Saya":cn.find(e=>e.emel===r)?.nama||r;function fN(){return[...wt.keys()].map(r=>{let e=PB(r),t=Qt.progs(e),n=Object.entries(e.p).filter(([,s])=>s.students.length);return{emel:r,saya:r===qe,nama:YC(r),aktif:r===qe||!!cn.find(s=>s.emel===r)?.aktif,n:new Set(n.flatMap(([,s])=>s.students.map(i=>i.id))).size,kelas:Object.values(e.p).reduce((s,i)=>s+(i.classes||[]).length,0),prog:n.map(([s,i])=>[t[s].name,i.students.length])}})}var oo="";function pN(){let r=[...wt.values()];if(!r.length||!r.every(n=>n.siap)||wn&&!WC){Bc.hasAttribute("data-masuk")?De("status").textContent="Memuatkan\u2026":io("Memuatkan rekod\u2026",{out:!0});return}if(wn)for(let[n,s]of wt)gb(n,s.murid);let e=We===tr?dN():PB(We);Qt.ringkas=We===tr?fN():null,We!==tr&&(e.teacher||=We===qe?dc:YC(We));let t=oo!==We;(t||yn([...RB(e)])!==yn([...RB(Qt.R)]))&&Qt.set(e,t),t&&(oo=We,Bc.toggleAttribute("data-lihat",We===tr)),Bc.setAttribute("data-masuk",""),Qt.tab(),fc(),gN()}function fc(){let r=[...wt.values()].some(e=>e.pend)||QC;De("status").textContent=We===tr?"Paparan semua guru. Pilih seorang guru untuk mencatat atau mengubah.":r?navigator.onLine?"Menghantar\u2026":"Tiada internet. Rekod akan dihantar apabila bersambung.":navigator.onLine?"Disimpan dalam talian":"Tiada internet. Cikgu masih boleh mencatat."}addEventListener("online",()=>oo&&fc());addEventListener("offline",()=>oo&&fc());var ob=0,ub=()=>ob=Math.max(ob+1,Date.now());function Eb(){if(We===tr||oo!==We)return;let r=We,e=wt.get(r);if(!e?.siap)return;let t=RB(PB(r)),n=RB(Qt.R),s=[];for(let[i,a]of n){let o=t.get(i),[c,l]=i.split("/"),h=Wt(Ft,"data",r,c,l);if(c==="tet"){if(!o||!e.tet.has(l)||yn(o)!==yn(a)){let $=jC(a);s.push(ee=>ee.set(h,$)),e.tet.set(l,$)}continue}let d=e.murid.get(l),p={},E=[],g={};o||(p.p=a.p,p.o=ub(),E.push("p","o")),(!o||yn(qC(o.s))!==yn(qC(a.s)))&&(p.s=jC(qC(a.s)),E.push("s"));for(let $ in a.r)(!o||!o.r[$]||yn(o.r[$])!==yn(a.r[$]))&&(g[$]={...jC(a.r[$]),o:d?.r?.[$]?.o||ub()},E.push(new zt("r",$)));let P=o?Object.keys(o.r).filter($=>!a.r[$]):[];if(!E.length&&!P.length)continue;let F={...d,...p,r:{...d?.r,...g}};for(let $ of P)delete F.r[$],g[$]=dB(),E.push(new zt("r",$));Object.keys(g).length&&(p.r=g),s.push($=>$.set(h,p,{mergeFields:E})),e.murid.set(l,F)}for(let i of t.keys())if(!n.has(i)){let[a,o]=i.split("/");s.push(c=>c.delete(Wt(Ft,"data",r,a,o))),e[a].delete(o)}if(wn){let i=ao.get(r)||{},a={...i},o={},c=new Set;for(let h of n.values())if(h.s){let d=h.s.id,p={parent:h.s.parent||"",phone:h.s.phone||""};c.add(d),(i[d]||p.parent||p.phone)&&yn(i[d])!==yn(p)&&(o[d]=a[d]=p)}for(let h of t.values())h.s&&!c.has(h.s.id)&&i[h.s.id]&&(o[h.s.id]=dB(),delete a[h.s.id]);let l=Object.keys(o).map(h=>new zt("m",h));l.length&&(ao.set(r,a),s.push(h=>h.set(pb(r),{m:o},{mergeFields:l})))}if(!s.length){fc();return}e.pend=!0,fc(),Cb(s)}function _b(){try{if(localStorage.getItem("rekodBacaan_naik"))return null;let r=Qt.clean(JSON.parse(localStorage.getItem("rekodBacaan")));return!r.sample&&Qt.cnt(r)[0]?r:null}catch{return null}}function gN(){let r=We===qe&&_b();if(De("naikBar").hidden=!r,r){let[e,t]=Qt.cnt(r);De("naikTxt").textContent=`Peranti ini ada ${e} murid dan ${t} rekod lama yang belum ada dalam akaun.`}}var yb=()=>{try{localStorage.setItem("rekodBacaan_naik",qe)}catch{}De("naikBar").hidden=!0};De("naikNo").onclick=yb;De("naikYa").onclick=()=>{let r=_b();if(!r||We!==qe)return;let e=Qt.R;for(let t of r.cp)e.cp.some(n=>n.id===t.id)||e.cp.push(t);for(let t in r.p){let n=r.p[t],s=e.p[t]??={k12:n.k12,k2:n.k2,students:[],logs:[]};s.students.length||(s.k12=n.k12,s.k2=n.k2);for(let o of["classes","mats"]){let c=n[o]||(o==="classes"?[...new Set(n.students.map(l=>l.cls).filter(Boolean))]:[]);s[o]=[...new Set([...s[o]||[],...c])]}s.jad=[...s.jad||[],...(n.jad||[]).filter(o=>!(s.jad||[]).some(c=>c.c===o.c))];let i=new Set(s.students.map(o=>o.id)),a=new Set(s.logs.map(o=>o.id));s.students.push(...n.students.filter(o=>!i.has(o.id))),s.logs.push(...n.logs.filter(o=>!a.has(o.id)))}r.teacher&&(!e.teacher||e.teacher===dc)&&(e.teacher=r.teacher),e.since??=r.since,Qt.set(e,!0),Eb(),yb()};function wb(r){r!==tr&&r!==qe&&!cn.some(t=>t.emel===r)&&(r=qe),We=r,oo="",un.set("ruang",r);let e=r===tr?[qe,...cn.map(t=>t.emel)]:[r];for(let t of[...wt.keys()])e.includes(t)||JC(t);if(r===tr){let t=new Map(wt);wt.clear();for(let n of e)t.has(n)&&wt.set(n,t.get(n))}e.forEach(fb),De("ruang").value=r,zC()}function cb(){De("ruang").innerHTML=`<option value="${ro(qe)}">Kelas saya</option>`+(cn.length?'<option value="*">Semua guru</option>':"")+cn.map(r=>`<option value="${ro(r.emel)}">${ro(r.nama||r.emel)}${r.aktif?"":" (dihentikan)"}</option>`).join(""),De("ruang").value=We,De("gList").innerHTML=cn.map(r=>`<div class="grow"><div><b>${ro(r.nama)}</b><div class="small">${ro(r.emel)} \xB7 ${r.aktif?"aktif":"akses dihentikan"}</div></div><button class="btn alt" type="button" data-guru="${ro(r.emel)}">${r.aktif?"Hentikan akses":"Beri semula akses"}</button></div>`).join("")||'<p class="small">Belum ada guru. Tambah guru pertama di bawah.</p>'}De("ruang").onchange=()=>wb(De("ruang").value);De("gForm").onsubmit=async r=>{r.preventDefault();let e=De("gEmel").value.trim().toLowerCase(),t=De("gNama").value.trim().slice(0,60),n=De("gMsg");if(!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(e)){n.textContent="E-mel tidak lengkap.";return}if(e===qe){n.textContent="Ini akaun utama. Ia sudah ada akses.";return}if(cn.some(s=>s.emel===e)){n.textContent="E-mel ini sudah ada dalam senarai.";return}MC(Wt(Ft,"guru",e),{nama:t,aktif:!0}).catch(()=>{n.textContent="Tidak dapat menambah guru. Cuba lagi."}),De("gForm").reset(),n.textContent=`${t} ditambah. Hantar pautan app, dan minta log masuk dengan ${e}.`};De("gList").onclick=r=>{let e=r.target.closest("[data-guru]");if(!e)return;let t=cn.find(n=>n.emel===e.dataset.guru);if(t.aktif&&!e.dataset.sure){e.dataset.sure=1,e.textContent="Pasti hentikan?";return}MC(Wt(Ft,"guru",t.emel),{nama:t.nama||"",aktif:!t.aktif}).catch(()=>{De("gMsg").textContent="Tidak dapat mengubah akses. Cuba lagi."}),De("gMsg").textContent=t.aktif?`Akses ${t.nama} dihentikan. Rekodnya masih boleh dilihat di sini.`:`${t.nama} boleh log masuk semula.`};function lb(r){if(wn=r==="utama",Bc.toggleAttribute("data-guru",!wn),De("akaun").textContent=qe+(wn?" (akaun utama)":""),De("ruangBox").hidden=De("guruCard").hidden=!wn,Qt.simpan=Eb,io("Memuatkan rekod\u2026",{out:!0}),!wn){We=qe,fb(qe);return}BN(),so??=ib({db:Ft,me:qe,akses:()=>cn}),so.tengok();let e=0;vB=no(ms(Ft,"guru"),t=>{cn=t.docs.map(n=>({emel:n.id,...n.data()})).sort((n,s)=>(n.nama||"").localeCompare(s.nama||"")),so.lukis(),!e++||We===tr?(We||(We=un.get("ruang")||qe),cb(),wb(We)):cb(),mb()},()=>{})}})();
