function parseCookie(cookieString, key) {
    if (!cookieString) return null;
    const match = cookieString.match(new RegExp('(^| )' + key + '=([^;]+)'));
    return match ? match[2] : null;
}

async function checkAdminAuth(context) {
    const { request, env } = context;
    const cookieHeader = request.headers.get('Cookie') || '';
    const authHeader = request.headers.get('Authorization') || '';
    
    let sessionId = parseCookie(cookieHeader, 'session_id');
    if (!sessionId && authHeader.startsWith('Bearer ')) {
        sessionId = authHeader.substring(7).trim();
    }

    if (!sessionId) {
        return false;
    }

    const user = await env.DB.prepare(`
        SELECT is_admin 
        FROM users 
        WHERE session_id = ?
    `).bind(sessionId).first();

    return user && user.is_admin === 1;
}

const corsHeaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

export async function onRequestOptions() {
    return new Response(null, { headers: corsHeaders });
}

export async function onRequestGet(context) {
    const isAdmin = await checkAdminAuth(context);
    if (!isAdmin) {
        return new Response(JSON.stringify({ error: "Zugriff verweigert" }), { 
            status: 401,
            headers: corsHeaders
        });
    }

    const { results: orders } = await context.env.DB.prepare(
        "SELECT * FROM orders ORDER BY created_at DESC"
    ).all();

    for (let order of orders) {
        const { results: items } = await context.env.DB.prepare(
            "SELECT * FROM order_items WHERE order_id = ?"
        ).bind(order.id).all();
        order.items = items;

        const hasOnlyGiftCards = items.length > 0 && items.every(i => 
            (i.product_name || '').toLowerCase().includes('gutschein') || 
            (i.product_name || '').toLowerCase().includes('gift')
        );

        order.shipping_cost = order.shipping_cost !== undefined && order.shipping_cost !== null 
            ? Number(order.shipping_cost) 
            : (hasOnlyGiftCards ? 0.00 : 5.90);
    }

    return new Response(JSON.stringify(orders), {
        headers: corsHeaders
    });
}

async function handleUpdateOrder(context) {
    const isAdmin = await checkAdminAuth(context);
    if (!isAdmin) {
        return new Response(JSON.stringify({ error: "Zugriff verweigert" }), { 
            status: 401,
            headers: corsHeaders
        });
    }
    
    const { orderId, status, trackingNumber } = await context.request.json();

    if (status) {
        await context.env.DB.prepare(
            "UPDATE orders SET status = ? WHERE id = ?"
        ).bind(status, orderId).run();
    }

    if (trackingNumber !== undefined) {
        await context.env.DB.prepare(
            "UPDATE orders SET tracking_number = ? WHERE id = ?"
        ).bind(trackingNumber, orderId).run();
    }

    return new Response(JSON.stringify({ success: true }), {
        headers: corsHeaders
    });
}

export async function onRequestPost(context) {
    const isAdmin = await checkAdminAuth(context);
    if (!isAdmin) {
        return new Response(JSON.stringify({ error: "Zugriff verweigert" }), { 
            status: 401,
            headers: corsHeaders
        });
    }

    const data = await context.request.json();

    if (data.action === 'create_manual_order') {
        const o = data.order;
        const items = data.items || [];

        if (!o || !o.id || !o.customer_name) {
            return new Response(JSON.stringify({ error: "Unvollständige Bestelldaten" }), { status: 400, headers: corsHeaders });
        }

        try {
            await context.env.DB.prepare(`
                INSERT INTO orders (id, payment_intent_id, customer_name, customer_email, shipping_address, shipping_note, tracking_number, total_amount, discount_amount, promo_code, shipping_cost, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).bind(
                o.id,
                o.payment_intent_id || null,
                o.customer_name,
                o.customer_email || '',
                o.shipping_address || '',
                o.shipping_note || '',
                o.tracking_number || '',
                parseFloat(o.total_amount) || 0,
                parseFloat(o.discount_amount) || 0,
                o.promo_code || 'Keiner',
                parseFloat(o.shipping_cost) || 5.90,
                o.status || 'Offen'
            ).run();

            for (const item of items) {
                await context.env.DB.prepare(`
                    INSERT INTO order_items (order_id, product_name, variant, quantity, price)
                    VALUES (?, ?, ?, ?, ?)
                `).bind(
                    o.id,
                    item.product_name,
                    item.variant || 'Standard',
                    parseInt(item.quantity) || 1,
                    parseFloat(item.price) || 0
                ).run();
            }

            return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
        } catch (err) {
            return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: corsHeaders });
        }
    }

    return handleUpdateOrder(context, data);
}

export async function onRequestPut(context) {
    return handleUpdateOrder(context);
}