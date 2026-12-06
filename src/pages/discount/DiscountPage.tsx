/** Dependencies */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import EditorJSHTML from 'editorjs-html'

/** Contexts */
import { useAuth } from '../../features/auth'

/** Models */
import { type Discount } from '../../features/discounts'
import { type City } from '../../features/users'
import { type DrawerHandle } from '../../global/components/drawer/Drawer'

/** Services */
import { getDiscountById } from '../../features/discounts'

/** Components */
import { PWABanner } from '../../features/pwa'
import { Drawer, Header, Navbar } from '../../global/components'
import { getAllCities, getCityLabel } from '../../features/users'

/** Style */
import './DiscountPage.scss'

/** Component */
function DiscountPage() {
    /** Params */
    const { id } = useParams();

    /** Contexts */
    const { user, logout } = useAuth();

    /** Refs */
    const drawerRef = useRef<DrawerHandle | null>(null);

    /** Memo */
    const editorjsParser = useMemo(() => EditorJSHTML(), []);

    /** State */
    const [discount, setDiscount] = useState<Discount | null>(null);
    const [cities, setCities] = useState<City[]>([]);

    /** Effects */
    useEffect(() => {
        if (!id) return;
        getDiscountById(id)
            .then((discount: Discount | null) => setDiscount(discount))
    }, []);

    useEffect(() => {
        getAllCities()
            .then((cities: City[]) => setCities(cities))
    }, []);

    /** Methods */
    const onDrawerToggleClick = (): void => {
        drawerRef.current?.open();
    }

    /** Node */
    return (
        <div className='page discount-page'>
            <Header text={cities && discount ? `${getCityLabel(discount.city, cities)} ∙ Convenzione` : 'Convenzione'} style={{ fontWeight: 700, textAlign: 'center' }}>
                <Header.Left>
                    <Link to='/discounts'>
                        <div className='back-btn'>
                            <span className='back-btn__icon'></span>
                        </div>
                    </Link>
                </Header.Left>
                <Header.Right>
                    <button type='button' className='drawer-toggle tertiary' onClick={onDrawerToggleClick}>
                        <span className='drawer-toggle__icon'></span>
                    </button>
                </Header.Right>
            </Header>
            <PWABanner closeIcon={`${import.meta.env.VITE_PUBLIC_URL}/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg`} />
            <Drawer ref={drawerRef} toggleIcon={`${import.meta.env.VITE_PUBLIC_URL}/icons/drag_handle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg`} closeIcon={`${import.meta.env.VITE_PUBLIC_URL}/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg`}>
                <Navbar isLogged={user ? true : false} userRole={user ? user.role : 'USER'} logOutIcon={`${import.meta.env.VITE_PUBLIC_URL}/icons/logout_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg`} externalUrlsMap={cities.find((c) => c.id === user?.city)?.links} onLogout={logout} />
            </Drawer>
            {
                !discount ?
                    '' :
                    <div>
                        <div className='discount-body'>
                            <img src={discount.img} alt='Immagine della convenzione' style={{ backgroundColor: discount.color }} className='discount-img' />
                            <div className='discount-title__wrapper'>
                                <h2 className='discount-title'>{discount.title}</h2>
                                <p className='discount-desc subtitle-xs'>{discount.discount}</p>
                            </div>
                            <div className='divider'></div>
                            <h2>Descrizione convenzione</h2>
                            <div dangerouslySetInnerHTML={{ __html: editorjsParser.parse(discount.content) }}></div>
                            <div className='divider'></div>
                            <div className='discount-info'>
                                <h2>Contatti</h2>
                                <div className='discount-contacts'>
                                    <a href={`mailto:${discount.email}`} className='discount-contact'>
                                        <span className='discount-contact__icon discount-contact__email-icon'></span>
                                        {discount.email}
                                    </a>
                                    <a href={`tel:+39${discount.phone}`} className='discount-contact'>
                                        <span className='discount-contact__icon discount-contact__phone-icon'></span>
                                        (+39) {discount.phone}
                                    </a>
                                    <a href={`https://www.google.com/maps/search/?api=1&query=${discount.address}`} target='_blank' className='discount-contact'>
                                        <span className='discount-contact__icon discount-contact__address-icon'></span>
                                        {discount.address}
                                    </a>
                                    {
                                        discount.website ?
                                            <a href={discount.website} target='_blank' className='discount-contact'>
                                                <span className='discount-contact__icon discount-contact__website-icon'></span>
                                                {discount.website}
                                            </a> : ''
                                    }
                                    {
                                        discount.social ?
                                            <a href={discount.social} target='_blank' className='discount-contact'>
                                                <span className='discount-contact__icon discount-contact__social-icon'></span>
                                                {discount.social}
                                            </a> : ''
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
            }
        </div>
    )
}

export default DiscountPage