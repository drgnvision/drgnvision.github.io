
/* ===== ONAI 파트너몰 화면 보조 (2026-12-31) : 이 줄부터 끝까지 지우면 이전 화면 ===== */
;(function ($) {
    if (!$) return;
    var CATE = [['002', 'Even Realities G2'], ['003', 'MemoMind'], ['004', 'Meta Ray-Ban Display'], ['005', 'Multi-Diopter Package']];
    var MOBILE = /^m-/.test(location.hostname);
    var COLOR = { '건메탈': '#4b4e54', '브라운': '#5e4437' };
    function split(t) {
        t = $.trim(t).replace(/\s+/g, ' ');
        var m = t.match(/^(.*?)\s*\(([^()]*)\)$/);
        return m ? [m[1], m[2]] : [t, ''];
    }
    function won(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
    function cards(root) {
        $(root).find('.item_unit').each(function () {
            var $u = $(this), n = parseInt($u.attr('data-unit'), 10), $li = $u.closest('.goods_prd_item, .goods_prd_item2, .item_gallery_type li');
            if ($u.data('done')) return;
            $u.data('done', 1);
            if (n) $u.text(n > 1 ? n + '개 단위' : '1개부터');
            var $n = $li.find('.item_name, .prd_name').first(), s = split($n.text());
            $n.text(s[0].replace(/^ONAI\s+/, ''));
            if (s[1]) $n.before($('<' + ($n.is('li') ? 'li' : 'span') + ' class="onai_fit"></' + ($n.is('li') ? 'li' : 'span') + '>').text(s[1]));
        });
    }
    function group() {
        var $g = $('.onai_group').first(), $ul = $g.find('.item_gallery_type > ul, ul.main_prd_list').first();
        if (!$ul.length) return;
        var $items = $ul.children('li').has('.item_unit');
        if (!$items.length) return;
        var $secs = $('<div class="onai_secs"></div>'), rest = 0;
        var list = CATE.concat([['', 'Others']]);
        $.each(list, function (i, c) {
            var $m = $items.filter(function () {
                var k = String($(this).find('.item_unit').attr('data-cate') || '').substr(0, 3);
                if ($(this).data('grp')) return false;
                return c[0] ? k === c[0] : true;
            });
            if (!$m.length) return;
            $m.data('grp', 1);
            var arr = $m.get().sort(function (a, b) {
                function key(e) { var t = $(e).find('.item_name, .prd_name').first().text(); return (/YOROKE/.test(t) ? '1' : '0') + t; }
                return key(a) < key(b) ? -1 : 1;
            });
            var span = Math.min(4, arr.length);
            var $u = $('<ul></ul>').attr('class', $ul.attr('class') || '').append(arr);
            if (!MOBILE) $u.css('grid-template-columns', 'repeat(' + span + ',minmax(0,1fr))');
            $('<section class="onai_sec"></section>').css('grid-column', MOBILE ? '' : 'span ' + span).append($('<h3></h3>').text(c[1])).append($u).appendTo($secs);
            rest += span;
        });
        $ul.replaceWith($secs);
        var $gd = $('.om_guide');
        if ($gd.length) {
            var $b = $('<div class="om_guide_box"></div>').append($gd.children('dl'));
            $gd.append($b).css('grid-column', MOBILE ? '' : rest % 4 ? 'span ' + (4 - rest % 4) : 'span 4').appendTo($secs);
        }
    }
    function title() {
        var $h = $('.item_detail_tit h3, .detail_info_top > h3').first();
        if (!$h.length) return;
        var s = split($h.text());
        if (s[1]) { $h.text(s[0]); $h.before($('<span class="onai_fit"></span>').text(s[1])); }
    }
    function stepper() {
        var $f = $('#frmView'), $s = $f.find('select[name="optionSnoInput"]').first(), $li = $f.find('.js_singel_option li[data-option-name]');
        if ($f.data('onai') || !/goods_view\.php/.test(location.pathname)) return;
        if (!$s.length && !$li.length) return;
        if (!$f.find('.option_total_display_area').length) return;
        $f.data('onai', 1);
        var price = parseInt(String($f.find('input[name="set_goods_price"]').val() || '0').replace(/[^\d]/g, ''), 10) || 0;
        var unit = 1, $m = $('.item_detail_list, .js_goods_detail_infotext').text().replace(/\s+/g, ' ').match(/묶음주문\s*(\d+)/);
        if ($m) unit = parseInt($m[1], 10);
        var rows = [], $box = $('<div class="onai_opt"></div>');
        ($s.length ? $s.find('option') : $li).each(function () {
            var el = this, v = $s.length ? this.value : String($(this).attr('data-params') || ''), name = $.trim($s.length ? $(this).text() : $(this).attr('data-option-name'));
            if (!v || this.disabled || $(this).hasClass('disabled')) return;
            var sno = (v.match(/^\d+/) || [''])[0];
            var $r = $('<div class="onai_row"><span class="onai_sw" aria-hidden="true"></span><span class="onai_nm"></span><div class="onai_step"><button type="button" class="d">−</button><input type="text" inputmode="numeric" value="0"><button type="button" class="u">+</button></div><span class="onai_sum"></span></div>');
            $r.find('.onai_nm').text(name);
            if (COLOR[name]) $r.find('.onai_sw').css('background', COLOR[name]); else $r.find('.onai_sw').remove();
            $r.find('.d').attr('aria-label', name + ' 수량 줄이기');
            $r.find('.u').attr('aria-label', name + ' 수량 늘리기');
            $r.find('input').attr('aria-label', name + ' 수량');
            var row = { v: v, sno: sno, $r: $r };
            row.nat = function () { return $f.find('.option_display_area .optionKey_' + sno).first(); };
            row.qty = function () { var $n = row.nat(); return $n.length ? parseInt($n.find('input[name="goodsCnt[]"]').val(), 10) || 0 : 0; };
            row.set = function (q) {
                q = Math.max(0, Math.ceil(q / unit) * unit);
                var $n = row.nat();
                if (!q) { if ($n.length) $n.find('.delete_goods').trigger('click'); later(); return; }
                if (!$n.length) { if ($s.length) $s.val(v).trigger('change'); else $(el).trigger('click'); $n = row.nat(); }
                var $i = $n.find('input[name="goodsCnt[]"]');
                if ($i.length && parseInt($i.val(), 10) !== q) $i.val(q).trigger('change');
                later();
            };
            $r.on('click', '.u', function () { row.set(row.qty() + unit); });
            $r.on('click', '.d', function () { row.set(row.qty() - unit); });
            $r.on('change', 'input', function () { row.set(parseInt(this.value.replace(/[^\d]/g, ''), 10) || 0); });
            $r.on('keydown', 'input', function (e) { if (e.keyCode === 13) { e.preventDefault(); $(this).trigger('change'); } });
            rows.push(row);
            $box.append($r);
        });
        if (!rows.length) return;
        var $tot = $('<div class="onai_total"><span></span><b></b></div>');
        $box.append($('<p class="onai_tip"></p>').text(unit > 1 ? '색상별 ' + unit + '개 단위로 주문합니다.' : '1개부터 주문할 수 있습니다.'));
        function sync() {
            var c = 0;
            $.each(rows, function (i, r) {
                var q = r.qty();
                c += q;
                r.$r.find('input').val(q);
                r.$r.find('.d').prop('disabled', !q);
                r.$r.find('.onai_sum').text(q ? won(q * price) : '');
            });
            $tot.find('span').text('합계 ' + c + '개');
            $tot.find('b').text(won(c * price));
        }
        function later() { sync(); setTimeout(sync, 150); setTimeout(sync, 600); }
        if (MOBILE) {
            var $bar = $('.js_goods_view_buy_btn').first();
            $('.detail_info_top').first().after($box);
            $bar.prepend($tot);
            $('body').addClass('onai_mview');
            $bar.find('a').each(function () {
                var cart = $(this).hasClass('detail_cart_btn');
                this.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    var c = 0;
                    $.each(rows, function (i, r) { c += r.qty(); });
                    if (!c) { alert('주문할 수량을 선택해 주세요.'); return; }
                    $(cart ? '.js_btn_add_cart' : '.js_btn_add_order').first().trigger('click');
                }, true);
            });
        } else {
            $f.addClass('onai_opt_on');
            $f.find('.option_total_display_area').before($box).before($tot);
        }
        later();
    }
    function fold() {
        var $d = $('#detail .detail_explain_box, .js_goods_description').first();
        if (!$d.length || $d.data('fold')) return;
        $d.data('fold', 1).addClass('onai_fold');
        $('<button type="button" class="onai_more">상세 이미지 펼쳐보기</button>').insertAfter($d).on('click', function () {
            var open = $d.hasClass('onai_fold');
            $d.toggleClass('onai_fold', !open);
            $(this).text(open ? '상세 이미지 접기' : '상세 이미지 펼쳐보기');
            if (!open) $('html,body').scrollTop($d.offset().top - 120);
        });
    }
    function trim() {
        $('dt').filter(function () { return /^적립예정 마일리지/.test($.trim($(this).text())); }).closest('dl').hide();
        $('.board_zone_list iframe').on('load', function () { try { $(this.contentDocument).find('.btn_date_check').css({ backgroundColor: '#26272a', borderColor: '#26272a' }); } catch (e) {} });
        var $w = $('.order_wrap, .order_cart, .content');
        $w.find('th').filter(function () { return $.trim($(this).text()) === '할인/적립'; }).each(function () {
            $(this).closest('table').find('col').eq($(this).index()).hide();
            $(this).hide();
        });
        $w.find('td.td_benefit').hide();
        $('.side_cont dt').filter(function () { return /은행계좌 안내/.test($(this).text()) && !$.trim($(this).next().find('.info_num').text()); }).closest('dl').hide();
        $w.find('th').filter(function () { return /^(쿠폰 사용|할인 및 적립)$/.test($.trim($(this).text())); }).closest('tr').hide();
        $('.mypage_index, .member_summary').find('li').filter(function () { return /적립예정 마일리지/.test($(this).text()); }).hide();
        $('.sub_depth1 a').each(function () { var t = $(this).text(); if (/^\s*-\s/.test(t) && !$(this).children().length) $(this).text(t.replace(/^\s*-\s*/, '')); });
    }
    function more() {
        var $l = $('.goods_product_list');
        if ($l.length && $l.children('li').length < 10) $l.siblings('.btn_box').hide();
    }
    $(function () {
        try { cards(document); group(); title(); stepper(); fold(); trim(); more(); } catch (e) { if (window.console) console.error('ONAI', e); }
        var m = location.search.match(/cateCd=(\d{3})/);
        if (m) $('.oh_nav a[data-cate="' + m[1] + '"]').addClass('on');
        $(document).ajaxComplete(function () { cards(document); setTimeout(function () { try { stepper(); } catch (e) {} }, 50); });
    });
})(window.jQuery);
